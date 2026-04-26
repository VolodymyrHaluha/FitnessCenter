'use server';
/**
 * @fileOverview A Genkit flow for generating personalized workout programs.
 *
 * - generateWorkoutProgram - A function that handles the workout program generation process.
 * - WorkoutProgramGeneratorInput - The input type for the generateWorkoutProgram function.
 * - WorkoutProgramGeneratorOutput - The return type for the generateWorkoutProgram function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const WorkoutProgramGeneratorInputSchema = z.object({
  goals: z
    .array(z.string())
    .describe(
      'Цілі користувача для тренувань (наприклад, "набір м\'язової маси", "схуднення", "збільшення витривалості").'
    ),
  equipment: z
    .array(z.string())
    .describe(
      'Доступне обладнання для тренувань (наприклад, "гантелі", "штанги", "тренажери", "власна вага", "без обладнання").'
    ),
  fitnessLevel: z
    .enum(['початківець', 'середній', 'просунутий'])
    .describe('Поточний рівень фізичної підготовки користувача.'),
});
export type WorkoutProgramGeneratorInput = z.infer<
  typeof WorkoutProgramGeneratorInputSchema
>;

const ExerciseSchema = z.object({
  name: z.string().describe('Назва вправи.'),
  sets: z.number().int().positive().describe('Кількість підходів.'),
  reps:
    z.string().describe('Кількість повторень або діапазон (наприклад, "8-12", "до відмови").'),
  weightInstruction:
    z.string().describe('Інструкція щодо ваги (наприклад, "Середня вага", "Вага, з якою ви можете виконати 8-12 повторень", "Власна вага").'),
  notes:
    z.string().optional().describe('Додаткові примітки до вправи (наприклад, "Відпочинок 60-90 секунд між підходами", "Суперсет з ...").'),
});

const DailyWorkoutSchema = z.object({
  day: z.string().describe('День тижня або номер дня (наприклад, "Понеділок", "День 1").'),
  focus: z
    .string()
    .describe(
      'Основна спрямованість тренування в цей день (наприклад, "Груди та трицепси", "Ноги", "Кардіо").'
    ),
  exercises: z.array(ExerciseSchema).describe('Список вправ для цього дня.'),
});

const WorkoutProgramGeneratorOutputSchema = z.object({
  programName: z.string().describe('Назва програми тренувань.'),
  durationWeeks:
    z.number().int().positive().describe('Рекомендована тривалість програми тренувань у тижнях.'),
  introduction: z
    .string()
    .describe(
      'Короткий вступ до програми тренувань, що пояснює її мету та особливості.'
    ),
  dailyWorkouts: z
    .array(DailyWorkoutSchema)
    .describe('Детальний розклад тренувань по днях.'),
  conclusion: z
    .string()
    .describe('Завершальні поради або рекомендації щодо програми.'),
});
export type WorkoutProgramGeneratorOutput = z.infer<
  typeof WorkoutProgramGeneratorOutputSchema
>;

const workoutProgramPrompt = ai.definePrompt({
  name: 'workoutProgramGeneratorPrompt',
  input: { schema: WorkoutProgramGeneratorInputSchema },
  output: { schema: WorkoutProgramGeneratorOutputSchema },
  prompt: `Ви є досвідченим персональним фітнес-тренером. Ваше завдання — створити персоналізовану програму тренувань на основі наданої інформації про користувача.

Цілі користувача: {{{goals}}}
Доступне обладнання: {{{equipment}}}
Рівень фізичної підготовки: {{{fitnessLevel}}}

Створіть детальну 4-тижневу програму тренувань, яка відповідає цілям, обладнанню та рівню підготовки користувача. Включіть чіткий розклад тренувань по днях, список вправ для кожного дня, кількість підходів, повторень та інструкції щодо ваги. Також додайте загальний вступ та висновок до програми.

Важливо:
- Адаптуйте програму для рівня фізичної підготовки:
  - Початківець: Фокус на правильній формі, менше складних вправ, менша інтенсивність.
  - Середній: Поступове збільшення інтенсивності, різноманітність вправ, можливе включення складніших технік.
  - Просунутий: Висока інтенсивність, складні вправи, прогресивне навантаження.
- Врахуйте доступне обладнання. Якщо "без обладнання", зосередьтеся на вправах з власною вагою.
- Структуруйте програму так, щоб забезпечити адекватний відпочинок і відновлення між тренуваннями для різних груп м'язів.
- Використовуйте термінологію та назви вправ українською мовою.

Генеруйте вивід у форматі JSON, який відповідає наступній схемі:
{{json_schema WorkoutProgramGeneratorOutputSchema}}`,
});

const generateWorkoutProgramFlow = ai.defineFlow(
  {
    name: 'generateWorkoutProgramFlow',
    inputSchema: WorkoutProgramGeneratorInputSchema,
    outputSchema: WorkoutProgramGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await workoutProgramPrompt(input);
    if (!output) {
      throw new Error('Failed to generate workout program.');
    }
    return output;
  }
);

export async function generateWorkoutProgram(
  input: WorkoutProgramGeneratorInput
): Promise<WorkoutProgramGeneratorOutput> {
  return generateWorkoutProgramFlow(input);
}
