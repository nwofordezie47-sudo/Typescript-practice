"use strict";
var TrafficLightColor;
(function (TrafficLightColor) {
    TrafficLightColor["Red"] = "RED";
    TrafficLightColor["Yellow"] = "YELLOW";
    TrafficLightColor["Green"] = "GREEN";
})(TrafficLightColor || (TrafficLightColor = {}));
function getTrafficLightAction(color) {
    switch (color) {
        case TrafficLightColor.Red:
            return "Stop";
        case TrafficLightColor.Yellow:
            return "Slow down and prepare to stop";
        case TrafficLightColor.Green:
            return "Go";
        default:
            return "Unknown color";
    }
}
console.log(getTrafficLightAction(TrafficLightColor.Red));
console.log(getTrafficLightAction(TrafficLightColor.Green));
