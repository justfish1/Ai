export function calculateProgress(tasks = []) {
  return tasks.length ? Math.round(tasks.filter(task => task.status === 'Completed').length / tasks.length * 100) : 0;
}

export function scoreRisk(probability, impact) {
  const scale = { 'منخفض': 1, 'متوسط': 2, 'مرتفع': 3 };
  return (scale[probability] || 2) * (scale[impact] || 2);
}

export function riskSeverity(score) {
  return score >= 6 ? 'مرتفع' : score >= 3 ? 'متوسط' : 'منخفض';
}

export function unmetDependencies(task, tasks = []) {
  if (!task?.dependencies) return [];
  return task.dependencies.split(/[,،]/).map(value => value.trim()).filter(Boolean).filter(dependency => {
    const found = tasks.find(candidate => candidate.id === dependency || candidate.name?.toLowerCase() === dependency.toLowerCase());
    return !found || found.status !== 'Completed';
  });
}

export function validateBackupShape(data) {
  if (!data || data.app !== 'AI Project Manager & Builder' || ![1, 2].includes(data.schema) || !Array.isArray(data.projects) || !Array.isArray(data.files)) {
    throw new Error('صيغة النسخة الاحتياطية غير صالحة');
  }
  const ids = new Set();
  for (const project of data.projects) {
    if (!project?.id || !project?.name || !Array.isArray(project.tasks) || !Array.isArray(project.memory) || !Array.isArray(project.risks)) {
      throw new Error('بيانات مشروع غير مكتملة');
    }
    if (ids.has(project.id)) throw new Error('يوجد رقم مشروع مكرر داخل النسخة');
    ids.add(project.id);
    for (const task of project.tasks) if (!task?.id || !task?.name) throw new Error('مهمة غير صالحة في النسخة الاحتياطية');
  }
  for (const file of data.files) {
    if (!file?.id || !file?.name || typeof file.data !== 'string' || !data.projects.some(project => project.id === file.projectId)) {
      throw new Error('بيانات ملف غير مكتملة أو مشروعه غير موجود');
    }
  }
  return true;
}
