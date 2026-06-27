enum TrafficLightColor {
    Red = "RED",
    Yellow = "YELLOW",
    Green = "GREEN"
}

function getTrafficLightAction(color: TrafficLightColor): string {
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
export {}
