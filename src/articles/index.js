import babyFeverWhenToCallDoctor from './baby-fever-when-to-call-doctor.js';
import babySpitUpVsVomitingReflux from './baby-spit-up-vs-vomiting-reflux.js';
import howMuchSleepBabyNeedsByAge from './how-much-sleep-baby-needs-by-age.js';
import babyFirstDentistVisit from './baby-first-dentist-visit.js';
import babyLedWeaningVsPurees from './baby-led-weaning-vs-purees.js';
import babyMassageGuide from './baby-massage-guide.js';
import babyMilestonesByAge from './baby-milestones-by-age.js';
import bottleAmountsByAge from './bottle-amounts-by-age.js';
import brushingBabyTeethFluorideByAge from './brushing-baby-teeth-fluoride-by-age.js';
import firstWordsLanguageDevelopment from './first-words-language-development.js';
import growthPercentilesExplained from './growth-percentiles-explained.js';
import howLongBreastfeedingSession from './how-long-breastfeeding-session.js';
import howToPottyTrainToddler from './how-to-potty-train-toddler.js';
import nightTimePottyTraining from './night-time-potty-training.js';
import pottyTrainingReadiness from './potty-training-readiness.js';
import pumpingSchedule from './pumping-schedule.js';
import solidFoodAmountsByAge from './solid-food-amounts-by-age.js';
import teethingFeverOrIllness from './teething-fever-or-illness.js';
import teethingRemediesWhatToAvoid from './teething-remedies-what-to-avoid.js';
import teethingTimeline from './teething-timeline.js';
import twinsFeedingSleepRoutine from './twins-feeding-sleep-routine.js';
import whenToStartSolids from './when-to-start-solids.js';
import babyConstipationSignsWhenToCall from './baby-constipation-signs-when-to-call.js';
import diaperRashCareWhenToCall from './diaper-rash-care-when-to-call.js';
import whenCanBabiesDrinkWater from './when-can-babies-drink-water.js';
import breastMilkStorage from './breast-milk-storage.js';
import babyRoomTemperatureSleep from './baby-room-temperature-sleep.js';
import newbornJaundiceWhenToCall from './newborn-jaundice-when-to-call.js';
import umbilicalCordStumpCare from './umbilical-cord-stump-care.js';
import howOftenToBatheNewborn from './how-often-to-bathe-newborn.js';
import safeSleepForBabies from './safe-sleep-for-babies.js';
import breastfeedingLatchAndPositions from './breastfeeding-latch-and-positions.js';
import babySunProtection from './baby-sun-protection.js';
import babyDiarrheaDehydrationWhenToCall from './baby-diarrhea-dehydration-when-to-call.js';
import babyMedicationLogForDoctor from './baby-medication-log-for-doctor.js';
import babyVaccineRecordChecklist from './baby-vaccine-record-checklist.js';
import babyGrowthMeasurementRecord from './baby-growth-measurement-record.js';
import babyFoodReactionDiary from './baby-food-reaction-diary.js';
import newbornScreeningResultsChecklist from './newborn-screening-results-checklist.js';
import babyHungerCues from './baby-hunger-cues.js';
import howToBurpABaby from './how-to-burp-a-baby.js';
import newbornWeightLossAndRegain from './newborn-weight-loss-and-regain.js';

// Researched long-form guides. Each article lives in its own file and carries
// every language it is published in (en, de, fr, pt-br, tr) plus its sources.
// They are merged into blogPosts; languages without a translation simply have
// no URL, and hreflang/sitemap/related links skip them.
//
// Article shape (see scripts/validate-locales.mjs for the checks):
// {
//   relatedPageId,                     // seoFeaturePages id for the tracker CTA
//   relatedPostIds?,                   // existing guides to show before automatic suggestions
//   slugs: { en, de, fr, 'pt-br', tr },
//   locales: {
//     <lang>: {
//       metaTitle, metaDescription, title, date, reviewed, intro,
//       sections: [{ title, body, list? }],   // body: paragraphs split by a blank line
//       faq: [{ question, answer }],
//       ctaText,
//       sources: [{ publisher, title, url }], // official health bodies only
//     },
//   },
// }

export const articleLangs = ['en', 'de', 'fr', 'pt-br', 'tr'];

export const sourceLabels = {
  en: { sources: 'Sources', reviewed: 'Last reviewed', author: 'Mamio Editorial Team' },
  de: { sources: 'Quellen', reviewed: 'Zuletzt geprüft', author: 'Mamio-Redaktion' },
  fr: { sources: 'Sources', reviewed: 'Dernière vérification', author: 'Équipe éditoriale Mamio' },
  'pt-br': { sources: 'Fontes', reviewed: 'Última revisão', author: 'Equipe editorial Mamio' },
  tr: { sources: 'Kaynaklar', reviewed: 'Son inceleme', author: 'Mamio Editör Ekibi' },
};

export const articles = {
  'baby-fever-when-to-call-doctor': babyFeverWhenToCallDoctor,
  'baby-spit-up-vs-vomiting-reflux': babySpitUpVsVomitingReflux,
  'how-much-sleep-baby-needs-by-age': howMuchSleepBabyNeedsByAge,
  'baby-first-dentist-visit': babyFirstDentistVisit,
  'baby-led-weaning-vs-purees': babyLedWeaningVsPurees,
  'baby-massage-guide': babyMassageGuide,
  'baby-milestones-by-age': babyMilestonesByAge,
  'bottle-amounts-by-age': bottleAmountsByAge,
  'brushing-baby-teeth-fluoride-by-age': brushingBabyTeethFluorideByAge,
  'first-words-language-development': firstWordsLanguageDevelopment,
  'growth-percentiles-explained': growthPercentilesExplained,
  'how-long-breastfeeding-session': howLongBreastfeedingSession,
  'how-to-potty-train-toddler': howToPottyTrainToddler,
  'night-time-potty-training': nightTimePottyTraining,
  'potty-training-readiness': pottyTrainingReadiness,
  'pumping-schedule': pumpingSchedule,
  'solid-food-amounts-by-age': solidFoodAmountsByAge,
  'teething-fever-or-illness': teethingFeverOrIllness,
  'teething-remedies-what-to-avoid': teethingRemediesWhatToAvoid,
  'teething-timeline': teethingTimeline,
  'twins-feeding-sleep-routine': twinsFeedingSleepRoutine,
  'when-to-start-solids': whenToStartSolids,
  'baby-constipation-signs-when-to-call': babyConstipationSignsWhenToCall,
  'diaper-rash-care-when-to-call': diaperRashCareWhenToCall,
  'when-can-babies-drink-water': whenCanBabiesDrinkWater,
  'breast-milk-storage': breastMilkStorage,
  'baby-room-temperature-sleep': babyRoomTemperatureSleep,
  'newborn-jaundice-when-to-call': newbornJaundiceWhenToCall,
  'umbilical-cord-stump-care': umbilicalCordStumpCare,
  'how-often-to-bathe-newborn': howOftenToBatheNewborn,
  'safe-sleep-for-babies': safeSleepForBabies,
  'breastfeeding-latch-and-positions': breastfeedingLatchAndPositions,
  'baby-sun-protection': babySunProtection,
  'baby-diarrhea-dehydration-when-to-call': babyDiarrheaDehydrationWhenToCall,
  'baby-medication-log-for-doctor': babyMedicationLogForDoctor,
  'baby-vaccine-record-checklist': babyVaccineRecordChecklist,
  'baby-growth-measurement-record': babyGrowthMeasurementRecord,
  'baby-food-reaction-diary': babyFoodReactionDiary,
  'newborn-screening-results-checklist': newbornScreeningResultsChecklist,
  'baby-hunger-cues': babyHungerCues,
  'how-to-burp-a-baby': howToBurpABaby,
  'newborn-weight-loss-and-regain': newbornWeightLossAndRegain,
};
