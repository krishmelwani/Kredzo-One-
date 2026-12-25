(function(global) {
    'use strict';
    var SCENES = ['dawn', 'morning', 'midday', 'afternoon', 'dusk', 'night'];
    var WEATHERS = ['clear', 'cloudy', 'rain', 'storm', 'fog', 'snow', 'haze'];
    var DEFAULT_WEATHER = 'clear';
    var hasDOM = typeof document !== 'undefined' && !!document.documentElement;
    var root = hasDOM ? document.documentElement : {
        setAttribute: function() {}
    };
    var state = {
        scene: null,
        weather: null,
        clock: '',
        source: 'init'
    };
    var manualScene = null,
        manualWeather = null;
    var subscribers = [],
        sceneTimer = null,
        weatherTimer = null;

    function sceneForHour(h) {
        if (h >= 5 && h < 8) return 'dawn';
        if (h >= 8 && h < 11) return 'morning';
        if (h >= 11 && h < 15) return 'midday';
        if (h >= 15 && h < 18) return 'afternoon';
        if (h >= 18 && h < 20) return 'dusk';
        return 'night'
    }

    function weatherForWmo(code) {
        if (code === 0) return 'clear';
        if (code === 1 || code === 2) return 'cloudy';
        if (code === 3) return 'cloudy';
        if (code === 45 || code === 48) return 'fog';
        if (code >= 51 && code <= 67) return 'rain';
        if (code >= 71 && code <= 77) return 'snow';
        if (code >= 80 && code <= 82) return 'rain';
        if (code === 85 || code === 86) return 'snow';
        if (code >= 95 && code <= 99) return 'storm';
        return DEFAULT_WEATHER
    }

    function apply() {
        var scene = manualScene || sceneForHour(new Date().getHours());
        var weather = manualWeather || state._liveWeather || DEFAULT_WEATHER;
        var changed = (scene !== state.scene) || (weather !== state.weather);
        state.scene = scene;
        state.weather = weather;
        state.clock = formatClock(new Date());
        state.source = manualWeather ? 'manual' : state._liveWeather ? 'live' : 'fallback';
        root.setAttribute('data-scene', scene);
        root.setAttribute('data-weather', weather);
        if (changed) notify();
        return changed
    }

    function formatClock(d) {
        var h = d.getHours(),
            m = d.getMinutes();
        var ampm = h >= 12 ? 'PM' : 'AM';
        var hh = h % 12;
        if (hh === 0) hh = 12;
        return hh + ':' + (m < 10 ? '0' + m : m) + ' ' + ampm
    }

    function notify() {
        var snap = getStateSnap();
        for (var i = 0; i < subscribers.length; i++) {
            try {
                subscribers[i](snap)
            } catch (e) {}
        }
    }

    function getStateSnap() {
        return {
            scene: state.scene,
            weather: state.weather,
            clock: state.clock,
            source: state.source
        }
    }

    function fetchWeather() {
        if (manualWeather) return;
        if (!hasDOM || !('geolocation' in navigator)) return;
        navigator.geolocation.getCurrentPosition(function(pos) {
            var lat = pos.coords.latitude.toFixed(3),
                lon = pos.coords.longitude.toFixed(3);
            var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=weather_code';
            fetch(url).then(function(r) {
                return r.ok ? r.json() : Promise.reject(r.status)
            }).then(function(data) {
                var code = data && data.current && data.current.weather_code;
                if (typeof code === 'number') {
                    state._liveWeather = weatherForWmo(code);
                    apply()
                }
            }).catch(function() {})
        }, function() {}, {
            timeout: 8000,
            maximumAge: 15 * 60 * 1000
        })
    }
    var KredilyTheme = {
        init: function(opts) {
            opts = opts || {};
            if (typeof opts.onChange === 'function') subscribers.push(opts.onChange);
            apply();
            sceneTimer = setInterval(function() {
                state.clock = formatClock(new Date());
                if (!apply()) notify()
            }, 60 * 1000);
            if (opts.weather !== !1) {
                fetchWeather();
                weatherTimer = setInterval(fetchWeather, 15 * 60 * 1000)
            }
            return this
        },
        setScene: function(scene) {
            manualScene = (scene && SCENES.indexOf(scene) >= 0) ? scene : null;
            apply();
            return this
        },
        setWeather: function(weather) {
            manualWeather = (weather && WEATHERS.indexOf(weather) >= 0) ? weather : null;
            apply();
            if (!manualWeather) fetchWeather();
            return this
        },
        refreshWeather: function() {
            fetchWeather();
            return this
        },
        getState: getStateSnap,
        subscribe: function(fn) {
            if (typeof fn === 'function') subscribers.push(fn);
            return this
        },
        _sceneForHour: sceneForHour,
        _weatherForWmo: weatherForWmo,
        SCENES: SCENES,
        WEATHERS: WEATHERS
    };
    global.KredilyTheme = KredilyTheme;
    if (typeof module !== 'undefined' && module.exports) module.exports = KredilyTheme
})(typeof window !== 'undefined' ? window : globalThis)