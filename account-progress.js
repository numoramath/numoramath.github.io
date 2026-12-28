/* Shared by the main page (app.js, clerk-auth.js) and the Numora AI page (ai-auth.js, ai-clerk.js),
   so both agree on what belongs to an account. */
function isNumoraProgressKey(key){return /^(numoraGrade$|numoraFreshStart$|numoraCompleted$|numoraStreak$|numoraAccuracyAttempts$|numoraAccuracyCorrect$|numoraTodayDate$|numoraTodayCompleted$|numoraMonthKey$|numoraMonthCompleted$|numoraBadgeProgress$|numoraXP$|numoraLifetimeXP$|numoraXpHistory$|numoraDailyQuestionHistory$|numoraHintTokens$|numoraHintPacks$|numoraHintCycle:|numoraXpAvatarStar$|numoraXpAvatarItem$|numoraXpOwnedRewards$|numoraDoubleXpAnswers$|numoraLessonIndex_|numoraPausedLesson_|numoraTheme$|numoraAnswerControl$|numoraClickToTypeAnswer$|numoraSavedSkills$|numoraMistakes$|numoraLessonNotes$|numoraDailyGoal$|numoraWeeklyGoal$|numoraAutoRead$|numoraAutoFocusAnswer$|numoraAutoExplain$|numoraReduceMotion$|numoraHighContrast$|numoraSoundEffects$|numoraReadingSize$|numoraLessonCelebrations$|numoraLanguage$|numoraCustomQuizLesson$|numoraCustomQuizCount$|numoraStudyPlan$|numoraWeeklyLessonPlan$|numoraQuestionBookmarks$|numoraFactDrillHistory$|numoraDataExplorerHistory$|numoraGeometryHistory$|numoraUnitConverterFavorites$|numoraDailyPuzzleState$|numoraPracticeQueue$|numoraSavedPlaylists$|numoraAccentColor$|numoraFontStyle$|numoraShowTimer$|numoraSpeechRate$|numoraCompactSidebar$|numoraShowStreakTip$|numoraFocusMode$|numoraDefaultLessonLength$|numoraTreasureCodes$|numoraTreasureMilestones$|numoraTreasureSixthRoll$|numoraRedeemedBonusCodes$|numoraGiftsMade$|numoraMySpace(?:Log)?$|numoraSeasonBook$|numoraThemePlus$|numoraGameRoom$|numoraLabMissions$|numoraWordQuiz$|numoraDecks$|numoraPinnedLessons$|numoraDailyChecks$|numoraChallengeHistory$|numoraBestChallenge(?:Streak)?$|numoraStreakFreezes$|numoraCustomTitle$|numoraFreeHints$|numoraBlitzBest$|numoraLastSpinDate$|numoraHomeChallengeDate$|numoraSubject(?:Completed$|_|Mistakes_|Notes_))/.test(key)||(Array.isArray(window.numoraAllSettingKeys)&&window.numoraAllSettingKeys.includes(key));}
/* Logging out must leave no name or email behind, on this page or on the Numora AI page.
   Saved work stays in numoraAccounts, which is only read after that person logs in again. */
function numoraForgetIdentity(){
  ['numoraLocalSession','numoraActiveEmail','numoraUser','numoraEmail','numoraPassword','numoraAIUser','numoraAIEmail'].forEach(key=>localStorage.removeItem(key));
  ['numoraSignupDraft','numoraPendingSetup'].forEach(key=>sessionStorage.removeItem(key));
}
/* Streak freezes, titles and challenge scores used to belong to the device. If someone is logged out and only
   one account was ever used here, they are that person's, so keep them in that account. Runs once. */
(()=>{
  if(localStorage.getItem('numoraDeviceExtrasMoved'))return;
  localStorage.setItem('numoraDeviceExtrasMoved','1');
  if(localStorage.getItem('numoraActiveEmail'))return;
  try{
    const accounts=JSON.parse(localStorage.getItem('numoraAccounts')||'{}'),emails=Object.keys(accounts);
    if(emails.length!==1)return;
    const progress=accounts[emails[0]].progress=accounts[emails[0]].progress||{};
    ['numoraDailyChecks','numoraChallengeHistory','numoraBestChallenge','numoraBestChallengeStreak','numoraStreakFreezes','numoraCustomTitle'].forEach(key=>{const value=localStorage.getItem(key);if(value!==null&&!(key in progress))progress[key]=value;});
    localStorage.setItem('numoraAccounts',JSON.stringify(accounts));
  }catch{}
})();
function numoraProgressScore(progress){
  if(!progress||typeof progress!=='object')return -1;
  const keys=Object.keys(progress).length;
  if(!keys)return 0;
  return Number(progress.numoraLifetimeXP||progress.numoraXP||0)+Number(progress.numoraCompleted||0)*10+keys;
}
/* Turns a Clerk person into a Numora account, keeping whichever progress is further along. */
function numoraClerkAccount(user,existing){
  const email=user.primaryEmailAddress.emailAddress.trim().toLowerCase();
  const name=[user.firstName,user.lastName].filter(Boolean).join(' ').trim()||user.username||email.split('@')[0]||'Learner';
  const saved=user.unsafeMetadata?.numoraProgress,cloud=saved&&typeof saved==='object'?saved:null,local=existing?.progress||null;
  // The cloud copy leaves out long lists such as notes, so keep this device's copy of those.
  const progress=cloud&&numoraProgressScore(cloud)>numoraProgressScore(local)?{...(local||{}),...cloud}:local||{};
  const now=new Date(),joinedAt=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  return {email,name,isNew:!existing&&!cloud,account:{joinedAt,language:'en',...(existing||{}),username:name,progress}};
}
/* The name to show on screen: the nickname when there is one, or "Learner" when "Hide my name" is on.
   The real account name stays in numoraUser. */
function numoraShownName(name){
  let space={};
  try{space=JSON.parse(localStorage.getItem('numoraMySpace')||'{}')||{};}catch{}
  if(space.private)return 'Learner';
  const clean=value=>String(value||'').replace(/[<>]/g,'').trim();
  return clean(space.nick)||clean(name)||'Learner';
}
