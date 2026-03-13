window.Models = {
  emptySchool: () => ({ name: 'Школа №1', startTime: '08:00', endTime: '19:00', maxWindowsTeacher: 2, lessonMinutes: 45 }),
  classModel: () => ({ id: Utils.uid('class'), name: '5А', grade: 5, shift: 1, profile_id: '' }),
  teacherModel: () => ({ id: Utils.uid('teacher'), name: 'Иванов И.И.', subjects: ['Математика'], max_load: 36 }),
  subjectModel: () => ({ id: Utils.uid('subject'), name: 'Математика', difficulty: 5, federal_hours: {}, allowed_grades: [1,2,3,4,5,6,7,8,9,10,11], control_allowed: true }),
  classroomModel: () => ({ id: Utils.uid('room'), name: '101', type: 'general', capacity: 30 }),
  scheduleEntryModel: () => ({ id: Utils.uid('entry'), class: '', day: 0, lesson: 1, subject: '', teacher: '', classroom: '', controlWork: false, homeworkMinutes: 0 })
};
