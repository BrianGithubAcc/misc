{
  const courses = Array.from(document.querySelectorAll('.panel')).map(panel => {
    const heading = panel.querySelector('.panel-heading');
    const body = panel.querySelector('.panel-body');

    const titleEl = heading?.querySelector('.panel-title span');
    const markEl = heading?.querySelector('[data-uoeid="assessment-result-mark"]');

    let credits = null;
    const byline = body?.querySelector('.uoe-selfservice-assessment-byline');
    if (byline) {
      const match = byline.textContent.match(/Credits:\s*(\d+)/);
      if (match) credits = parseInt(match[1], 10);
    }

    return {
      course: titleEl ? titleEl.textContent.trim().replace(/\s+/g, ' ') : null,
      mark: markEl ? parseFloat(markEl.textContent.trim()) : null,
      credits
    };
  });

  // Split into valid + missing
  const validCourses = courses.filter(c => c.mark != null && c.credits != null);
  const missingCourses = courses.filter(c => c.mark == null);

  const totalCredits = validCourses.reduce((sum, c) => sum + c.credits, 0);

  const weightedSum = validCourses.reduce((sum, c) => {
    return sum + (c.mark * c.credits);
  }, 0);

  const averageMark = totalCredits > 0 ? weightedSum / totalCredits : null;

  console.log({
    courses,
    totalCredits,
    averageMark,
    missingCourses: missingCourses.map(c => c.course)
  });
}
