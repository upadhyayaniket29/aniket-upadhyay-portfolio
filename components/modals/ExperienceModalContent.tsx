"use client";

import { Timeline } from "../experience/Timeline";
import Tekina from "../Tekina";

export default function ExperienceModalContent() {
  return <div className="space-y-6">
    <Timeline/>
    <Tekina experience/>
  </div>;
}
