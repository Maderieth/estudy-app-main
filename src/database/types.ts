export interface User {
  id: string
  name?: string
  email: string
  photo?: string
  family_name?: string
  given_name?: string
  password?: string
}

export interface Course {
  id: string
  name: string
  abreviature: string
  category: string
  docente: string
  color: string
  user_id: string
}

export interface Schedule {
  id: string
  day_week: string
  check_in_time: string
  check_out_time: string
  type: string
  code: string
  course_id: string
  id_push_notify: string
}

export interface Activity {
  id: string
  name: string
  type: string
  status: string
  reminder: string
  end_date: string
  is_notify: boolean
  description: string
  course_id: string
  id_push_notify?: string
}

export interface ActivityOnCourse extends Activity, Course {
  course: string
}

export interface CourseGroupActivities extends Course {
  activity_total: number
}

export interface ActivityOnCourseInner extends Course {
  activities: Activity[]
}


export interface Reminder {
  id: string
  name: string
  end_date?: string
  is_check: boolean
  user_id: string
  id_push_notify?: string
}