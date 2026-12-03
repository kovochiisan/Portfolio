import type { Metadata } from "next";
import CaseStudy from "../../../components/CaseStudy";
export const metadata: Metadata = {"title":"Smart Solar Monitoring & Control System","description":"An IoT-based solar and battery monitoring system designed for off-grid communities.","alternates":{"canonical":"/projects/smart-solar"},"openGraph":{"title":"Smart Solar Monitoring & Control System","description":"An IoT-based solar and battery monitoring system designed for off-grid communities.","url":"/projects/smart-solar"}};
const study = {
  "title": "Smart Solar Monitoring & Control System",
  "eyebrow": "CAPSTONE / IOT",
  "description": "An IoT-based solar and battery monitoring system designed for off-grid communities.",
  "role": "Capstone team leader; contributed frontend and backend development, coordination, and integration.",
  "process": [
    "Monitor voltage, current, and temperature using an ESP32 and sensors.",
    "Transmit data through MQTT and present it in a PHP/MySQL web dashboard.",
    "Implement battery state-of-charge-based load control and system monitoring."
  ],
  "result": "A capstone prototype for off-grid solar monitoring and control. Further field deployment and long-term performance are not asserted.",
  "tools": [
    "ESP32",
    "C++",
    "PHP",
    "MySQL",
    "MQTT",
    "JavaScript"
  ],
  "image": "/images/SmartSolarLogo.jpg"
};
export default function Page(){return <CaseStudy study={study}/>;}
