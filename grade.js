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

  const validCourses = courses.filter(c => c.mark != null && c.credits != null);
  const missingCourses = courses.filter(c => c.mark == null && c.credits != null);

  const totalCredits = validCourses.reduce((sum, c) => sum + c.credits, 0);

  const weightedSum = validCourses.reduce((sum, c) => {
    return sum + (c.mark * c.credits);
  }, 0);

  const averageMark = totalCredits > 0 ? weightedSum / totalCredits : null;

  const knownPart = validCourses
    .map(c => `${c.mark}*${c.credits}`)
    .join(" + ");

  const missingPart = missingCourses
    .map((c, i) => `m_${i + 1}*${c.credits}`)
    .join(" + ");

  const numerator = [knownPart, missingPart].filter(Boolean).join(" + ");

  const denominator = courses
    .filter(c => c.credits != null)
    .map(c => c.credits)
    .join(" + ");

  const formula = `(${numerator}) / (${denominator})`;

  console.log({
    courses,
    totalCredits,
    averageMark,
    missingCourses: missingCourses.map(c => c.course),
    formula
  });
}
