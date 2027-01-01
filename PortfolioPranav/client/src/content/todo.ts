/**
 * TODO: facts Pranav still has to confirm, by project. Shown on each case study while running
 * `npm run dev`, and left out of the production build.
 */
export const todo: Record<string, string[]> = {
  cloudvault: [
    'Was this a solo or team project?',
    'Is the share link the hardest part you solved? If not, tell me what was.',
    'What did you learn?',
    'Screenshots of the signed-in dashboard, with sample files only.',
  ],
  bidbridge: [
    'Was this a solo or team project?',
    'Is checking the AI output the hardest part you solved? If not, tell me what was.',
    'What did you learn?',
    'The in-app screenshots show an older brown theme. Newer ones with real building materials would be stronger.',
  ],
  heartinsights: [
    'The live site calls localhost, so sign-in fails for visitors. Point it at your hosted backend, then add the live link.',
    'The GitHub repository returns 404. Make it public or leave the button hidden.',
    'Was this a solo or team project?',
    'Which dataset and algorithm did you use, and how accurate is it on test data?',
    'Batch CSV prediction is in the README, but the Flask route is missing from the code I have. Does it work?',
    'Is preparing the input the hardest part you solved? If not, tell me what was.',
    'What did you learn?',
    'Screenshots of a result and its chart, with made-up patient data.',
  ],
  ordrika: [
    'Screenshots use the demo data that ships with the project, not a real cafe.',
    'Is this a solo or team project?',
    'Is the shared table session the hardest part you solved? If not, tell me what was.',
    'What have you learned so far?',
    'Is any real cafe using it? I have not claimed so.',
  ],
}
