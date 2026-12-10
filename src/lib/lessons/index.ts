import type { Level } from "../content";
import { classLevel, type ClassSpec, type LessonSpec } from "./spec";
import { CLASS_2 } from "./class-02";
import { CLASS_3 } from "./class-03";

/** Curriculum v6 classes, replacing the old lessons of the same class number. */
export const NEW_CLASSES: ClassSpec[] = [CLASS_2, CLASS_3];
export const NEW_LEVELS: Level[] = NEW_CLASSES.map(classLevel);

const byId = new Map<string, { spec: LessonSpec; classN: number }>();
for (const spec of NEW_CLASSES) for (const lesson of spec.lessons) byId.set(lesson.id, { spec: lesson, classN: spec.n });

export const newLesson = (topicId: string) => byId.get(topicId);
export const isNewCurriculumTopic = (topicId: string) => byId.has(topicId);
