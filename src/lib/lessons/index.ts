import type { Level } from "../content";
import { classLevel, type ClassSpec, type LessonSpec } from "./spec";
import { CLASS_2 } from "./class-02";
import { CLASS_3 } from "./class-03";
import { CLASS_4 } from "./class-04";
import { CLASS_5 } from "./class-05";
import { CLASS_6 } from "./class-06";
import { CLASS_7 } from "./class-07";
import { CLASS_8 } from "./class-08";
import { CLASS_9 } from "./class-09";
import { CLASS_10 } from "./class-10";
import { CLASS_11 } from "./class-11";
import { CLASS_12 } from "./class-12";
import { CLASS_13 } from "./class-13";
import { CLASS_14 } from "./class-14";
import { CLASS_15 } from "./class-15";

/** Curriculum v6 classes, replacing the old lessons of the same class number. */
export const NEW_CLASSES: ClassSpec[] = [CLASS_2, CLASS_3, CLASS_4, CLASS_5, CLASS_6, CLASS_7, CLASS_8, CLASS_9, CLASS_10, CLASS_11, CLASS_12, CLASS_13, CLASS_14, CLASS_15];
export const NEW_LEVELS: Level[] = NEW_CLASSES.map(classLevel);

const byId = new Map<string, { spec: LessonSpec; classN: number }>();
for (const spec of NEW_CLASSES) for (const lesson of spec.lessons) byId.set(lesson.id, { spec: lesson, classN: spec.n });

export const newLesson = (topicId: string) => byId.get(topicId);
export const isNewCurriculumTopic = (topicId: string) => byId.has(topicId);
