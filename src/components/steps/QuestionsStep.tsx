import type { EventFormData, Option, Question } from '../../types';
import { Button } from '../Button';
import { Icon } from '../Icon';

type QuestionsStepProps = {
  data: EventFormData;
  onChange: (data: EventFormData) => void;
};

const emptyOption = (): Option => ({ text: '', is_correct: false });

const emptyQuestion = (): Question => ({
  question: '',
  options: [
    { text: '', is_correct: true },   // first option correct by default
    { text: '', is_correct: false },
    { text: '', is_correct: false },
    { text: '', is_correct: false },
  ],
});

export function QuestionsStep({ data, onChange }: QuestionsStepProps) {
  function updateQuestion(
    storyIndex: number,
    questionIndex: number,
    changes: Partial<Question>
  ) {
    const stories = data.stories.map((story, sIdx) => {
      if (sIdx !== storyIndex) return story;

      const questions = story.questions.map((q, qIdx) =>
        qIdx === questionIndex ? { ...q, ...changes } : q
      );

      return { ...story, questions };
    });

    onChange({ ...data, stories });
  }

  function setCorrectOption(
    storyIndex: number,
    questionIndex: number,
    optionIndex: number
  ) {
    const question = data.stories[storyIndex].questions[questionIndex];

    const updatedOptions = question.options.map((opt, idx) => ({
      ...opt,
      is_correct: idx === optionIndex,
    }));

    updateQuestion(storyIndex, questionIndex, { options: updatedOptions });
  }

  function updateOptionText(
    storyIndex: number,
    questionIndex: number,
    optionIndex: number,
    text: string
  ) {
    const question = data.stories[storyIndex].questions[questionIndex];

    const updatedOptions = question.options.map((opt, idx) =>
      idx === optionIndex ? { ...opt, text } : opt
    );

    updateQuestion(storyIndex, questionIndex, { options: updatedOptions });
  }

  function addQuestion(storyIndex: number) {
    const stories = data.stories.map((story, idx) =>
      idx === storyIndex
        ? { ...story, questions: [...story.questions, emptyQuestion()] }
        : story
    );

    onChange({ ...data, stories });
  }

  function removeQuestion(storyIndex: number, questionIndex: number) {
    const stories = data.stories.map((story, idx) => {
      if (idx !== storyIndex || story.questions.length === 1) return story;

      return {
        ...story,
        questions: story.questions.filter((_, qIdx) => qIdx !== questionIndex),
      };
    });

    onChange({ ...data, stories });
  }

  function removeOption(
    storyIndex: number,
    questionIndex: number,
    optionIndex: number
  ) {
    const question = data.stories[storyIndex].questions[questionIndex];

    if (question.options.length <= 2) return;

    let filtered = question.options.filter((_, idx) => idx !== optionIndex);

    // Ensure at least one correct option remains
    if (!filtered.some((o) => o.is_correct)) {
      filtered[0].is_correct = true;
    }

    updateQuestion(storyIndex, questionIndex, { options: filtered });
  }

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
        Multiple Choice Questions
      </h2>

      <div className="mt-10 space-y-8">
        {data.stories.map((story, storyIndex) => (
          <section
            key={storyIndex}
            className="rounded-2xl border p-6 bg-white shadow"
          >
            <h3 className="text-xl font-bold">
              Story: {story.story_title || `Story ${storyIndex + 1}`}
            </h3>

            {story.questions.map((question, questionIndex) => (
              <div key={questionIndex} className="mt-6 border p-5 rounded-xl">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold">Question {questionIndex + 1}</h4>
                  <button
                    onClick={() =>
                      removeQuestion(storyIndex, questionIndex)
                    }
                  >
                    <Icon name="trash" />
                  </button>
                </div>

                <input
                  className="mt-3 w-full border p-3 rounded"
                  value={question.question}
                  placeholder="Enter question"
                  onChange={(e) =>
                    updateQuestion(storyIndex, questionIndex, {
                      question: e.target.value,
                    })
                  }
                />

                <div className="mt-4 space-y-3">
                  {question.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="flex gap-3 items-center">
                      <input
                        className="flex-1 border p-2 rounded"
                        value={option.text}
                        placeholder={`Option ${optionIndex + 1}`}
                        onChange={(e) =>
                          updateOptionText(
                            storyIndex,
                            questionIndex,
                            optionIndex,
                            e.target.value
                          )
                        }
                      />

                      {/* ✅ RADIO BUTTON */}
                      <input
                        type="radio"
                        name={`correct-${storyIndex}-${questionIndex}`}
                        checked={option.is_correct}
                        onChange={() =>
                          setCorrectOption(
                            storyIndex,
                            questionIndex,
                            optionIndex
                          )
                        }
                      />

                      <button
                        onClick={() =>
                          removeOption(
                            storyIndex,
                            questionIndex,
                            optionIndex
                          )
                        }
                      >
                        -
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  className="mt-3 text-blue-600"
                  onClick={() =>
                    updateQuestion(storyIndex, questionIndex, {
                      options: [...question.options, emptyOption()],
                    })
                  }
                >
                  <Icon name="plus" /> Add option
                </button>
              </div>
            ))}

            <Button
              className="mt-6"
              onClick={() => addQuestion(storyIndex)}
            >
              Add Question
            </Button>
          </section>
        ))}
      </div>
    </div>
  );
}


// import type { EventFormData, Option, Question } from '../../types';
// import { Button } from '../Button';
// import { Icon } from '../Icon';

// type QuestionsStepProps = {
//   data: EventFormData;
//   onChange: (data: EventFormData) => void;
// };

// const emptyOption = (): Option => ({ text: '', is_correct: false });
// const emptyQuestion = (): Question => ({
//   question: '',
//   options: [
//     { text: '', is_correct: true },
//     { text: '', is_correct: false },
//     { text: '', is_correct: false },
//     { text: '', is_correct: false },
//   ],
// });

// export function QuestionsStep({ data, onChange }: QuestionsStepProps) {
//   function updateQuestion(storyIndex: number, questionIndex: number, changes: Partial<Question>) {
//     const stories = data.stories.map((story, currentStoryIndex) => {
//       if (currentStoryIndex !== storyIndex) {
//         return story;
//       }

//       const questions = story.questions.map((question, currentQuestionIndex) =>
//         currentQuestionIndex === questionIndex ? { ...question, ...changes } : question,
//       );

//       return { ...story, questions };
//     });

//     onChange({ ...data, stories });
//   }

//   function updateOption(storyIndex: number, questionIndex: number, optionIndex: number, changes: Partial<Option>) {
//     const question = data.stories[storyIndex].questions[questionIndex];
//     const options = question.options.map((option, currentOptionIndex) =>
//       currentOptionIndex === optionIndex ? { ...option, ...changes } : option,
//     );

//     updateQuestion(storyIndex, questionIndex, { options });
//   }

//   function addQuestion(storyIndex: number) {
//     const stories = data.stories.map((story, index) =>
//       index === storyIndex ? { ...story, questions: [...story.questions, emptyQuestion()] } : story,
//     );

//     onChange({ ...data, stories });
//   }

//   function removeQuestion(storyIndex: number, questionIndex: number) {
//     const stories = data.stories.map((story, index) => {
//       if (index !== storyIndex || story.questions.length === 1) {
//         return story;
//       }

//       return { ...story, questions: story.questions.filter((_, currentIndex) => currentIndex !== questionIndex) };
//     });

//     onChange({ ...data, stories });
//   }

//   function removeOption(storyIndex: number, questionIndex: number, optionIndex: number) {
//     const question = data.stories[storyIndex].questions[questionIndex];
//     if (question.options.length <= 2) {
//       return;
//     }

//     updateQuestion(storyIndex, questionIndex, {
//       options: question.options.filter((_, currentIndex) => currentIndex !== optionIndex),
//     });
//   }

//   return (
//     <div>
//       <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Multiple Choice Questions</h2>
//       <p className="mt-6 text-base font-medium text-slate-500 sm:text-lg">
//         Add questions for each story. Each question must have at least one correct option.
//       </p>

//       <div className="mt-10 space-y-8">
//         {data.stories.map((story, storyIndex) => (
//           <section key={storyIndex} className="interactive-card rounded-2xl border border-violet-100 bg-white/90 p-5 shadow-sm sm:p-7">
//             <h3 className="flex items-center gap-3 text-xl font-extrabold text-slate-900">
//               <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
//               Story: {story.story_title || `Story ${storyIndex + 1}`}
//             </h3>

//             <div className="mt-7 space-y-6">
//               {story.questions.map((question, questionIndex) => (
//                 <article key={questionIndex} className="interactive-card rounded-2xl border border-violet-100 bg-white p-5 sm:p-6">
//                   <div className="flex items-center justify-between">
//                     <h4 className="text-base font-extrabold text-slate-700">Question {questionIndex + 1}</h4>
//                     <button className="rounded-lg p-2 text-red-500 hover:bg-red-50" onClick={() => removeQuestion(storyIndex, questionIndex)}>
//                       <Icon name="trash" className="h-5 w-5" />
//                     </button>
//                   </div>

//                   <input
//                     className="mt-4 w-full rounded-xl border border-slate-300 px-5 py-3.5 text-base font-semibold outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
//                     value={question.question}
//                     onChange={(event) => updateQuestion(storyIndex, questionIndex, { question: event.target.value })}
//                     placeholder="Enter your question"
//                   />

//                   <div className="mt-5 space-y-3">
//                     {question.options.map((option, optionIndex) => (
//                       <div key={optionIndex} className="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-center">
//                         <input
//                           className="rounded-lg border border-slate-300 px-4 py-3 text-base font-medium outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
//                           value={option.text}
//                           onChange={(event) => updateOption(storyIndex, questionIndex, optionIndex, { text: event.target.value })}
//                           placeholder={`Option ${optionIndex + 1}`}
//                         />
//                         <label className="flex items-center gap-2 text-base font-semibold text-slate-700">
//                           <input
//                             className="h-5 w-5 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
//                             type="checkbox"
//                             checked={option.is_correct}
//                             onChange={(event) => updateOption(storyIndex, questionIndex, optionIndex, { is_correct: event.target.checked })}
//                           />
//                           Correct
//                         </label>
//                         <button className="justify-self-start rounded-lg px-3 py-2 text-red-400 hover:bg-red-50" onClick={() => removeOption(storyIndex, questionIndex, optionIndex)}>
//                           -
//                         </button>
//                       </div>
//                     ))}
//                   </div>

//                   <button
//                     className="mt-4 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-base font-semibold text-violet-700 hover:bg-violet-50"
//                     onClick={() => updateQuestion(storyIndex, questionIndex, { options: [...question.options, emptyOption()] })}
//                   >
//                     <Icon name="plus" className="h-5 w-5" /> Add option
//                   </button>
//                 </article>
//               ))}
//             </div>

//             <Button className="mt-6" variant="ghost" icon={<Icon name="plus" className="h-5 w-5" />} onClick={() => addQuestion(storyIndex)}>
//               Add Question to this Story
//             </Button>
//           </section>
//         ))}
//       </div>
//     </div>
//   );
// }

