async function runAIMatchingForSeeker(seekerProfile, allJobs) {
  const seekerEmbedding = await embedProfile(seekerProfile);
  const jobsWithScores = await Promise.all(
    allJobs.map(async (job) => {
      const jobEmbedding = await embedJob(job);
      const score = cosineSimilarity(seekerEmbedding, jobEmbedding);
      return { job, score };
    })
  );
  jobsWithScores.sort((a, b) => b.score - a.score);
  return jobsWithScores.slice(0, 10).map((item) => item.job); // top 10
}

function runAIMatchingForRecruiter(recruiterJob, allSeekers) {
  return allSeekers.filter(
    (seeker) =>
      seeker.skills.some((skill) =>
        recruiterJob.jobDescription.toLowerCase().includes(skill.toLowerCase())
      ) || parseInt(seeker.experience) >= recruiterJob.yearsOfExperience
  );
}

//Test

// function runAIMatchingForSeeker(seekerProfile, allJobs) {
//   // Example logic: match if seeker has at least one required skill or enough experience
//   return allJobs.filter(job =>
//     seekerProfile.skills.some(skill =>
//       job.jobDescription.toLowerCase().includes(skill.toLowerCase())
//     ) ||
//     parseInt(seekerProfile.experience) >= job.yearsOfExperience
//   );
// }

// function runAIMatchingForRecruiter(recruiterProfile, allJobSeekers) {
//   // Example logic: match if job description matches seeker skills
//   return allJobSeekers.filter(seeker =>
//     seeker.skills.some(skill =>
//       recruiterProfile.jobDescription.toLowerCase().includes(skill.toLowerCase())
//     ) ||
//     parseInt(seeker.experience) >= recruiterProfile.yearsOfExperience
//   );
// }

// module.exports = {
//   runAIMatchingForSeeker,
//   runAIMatchingForRecruiter,
// };
