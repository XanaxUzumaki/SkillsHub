function saveJob(job){
  let jobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

  if(!jobs.includes(job)){
    jobs.push(job);
    localStorage.setItem("savedJobs", JSON.stringify(jobs));
    alert("Job saved successfully!");
  } else {
    alert("Already saved");
  }
}

function applyJob(job){
  localStorage.setItem("selectedJob", job);
  window.location.href = "profile.html";
}

function startLearning(course){
  localStorage.setItem("course", course);
  window.location.href = "training.html";
} function openCourse(course){
  localStorage.setItem("selectedCourse", course);

  // reset progress for new course
  localStorage.setItem("progress", 0);

  window.location.href = "courses.html";
}