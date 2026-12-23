import apiClient from "../../../axios";

class CourseEnrollmentService {
  submitCourseAnnouncement(data, token) {
    return apiClient
      .post(`/api/v1/course-announcement/submit`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  getCourseDetailsAnnouncementByUserId(user_id, service_id, token) {
    return apiClient
      .get(
        `/api/v1/course-announcement/get-application-details/${user_id}/${service_id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  // has this CID / reference no already applied to the programme?
  checkAlreadyApplied(courseApplicationNo, cidNo, referenceNo) {
    return apiClient
      .get(`/api/v1/public/course-enrollment-trainee/check-applied`, {
        params: { courseApplicationNo, cidNo, referenceNo },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  // Reject a pending applicant (status 58) with remarks; the applicant gets an SMS and email
  rejectTrainee(data, token) {
    return apiClient
      .post(`/api/v1/course-announcement/reject-trainee`, data, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  submitTrainee(data) {
    return apiClient
      .post(`/api/v1/public/course-enrollment-trainee/submit`, data, {})
      .then((response) => response)
      .catch((error) => error);
  }

  getCourseAppliedTraineesByApplicationNo(application_no) {
    return apiClient
      .get(
        `/api/v1/public/course-enrollment-trainee/get-applicant-details/${application_no}`,
      )
      .then((response) => response)
      .catch((error) => error);
  }

  getCourseAppliedTraineesReAssessmentByApplicationNo(application_no) {
    return apiClient
      .get(
        `/api/v1/public/course-enrollment-trainee/get-reassessment-applicant-details/${application_no}`,
      )
      .then((response) => response)
      .catch((error) => error);
  }

  submitSelectedTrainee(data, token) {
    return apiClient
      .post(
        `/api/v1/public/course-enrollment-trainee/selected-trainees`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  submitReassessmentTrainees(data, token) {
    return apiClient
      .post(
        `/api/v1/public/course-enrollment-trainee/selected-reassessment-trainees`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  updateTraineeApplication(data, token) {
    return apiClient
      .post(
        `/api/v1/public/course-enrollment-trainee/update-trainees-application`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  getFailedTraineeDetails(user_id, course_id, certification_level_id, service_id) {
    return apiClient
      .get(
        `/api/v1/public/course-enrollment-trainee/get-trainee-details/${user_id}/${course_id}/${certification_level_id}/${service_id}`,
      )
      .then((response) => response)
      .catch((error) => error);
  }

  selectUnselectTrainee(data) {
    return apiClient
      .post(
        `/api/v1/public/course-enrollment-trainee/select-unselect-trainees`,
        data,
        {},
      )
      .then((response) => response)
      .catch((error) => error);
  }

  getReAssessmentServiceName(token) {
    return apiClient
      .get(
        `/api/v1/course-announcement/get-reassessment-service-name`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  getTraineeDetailsById(traineeId, token) {
    return apiClient
      .get(
        `/api/v1/course-announcement/get-trainee-verification-details/${traineeId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  fetchAssignedAssessors(application_no, token) {
    return apiClient
      .get(
        `/api/v1/public/course-enrollment-trainee/get-assigned-assessors/${application_no}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  removeTraineeFromSelectedProgramme(data, token) {
    return apiClient
      .post(
        `/api/v1/public/course-enrollment-trainee/remove-selected-trainee`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

   getListSelectedBQFTraineeForExcel(application_no, token) {
    return apiClient
      .get(
        `/api/v1/accredited-course/get-list-selected-Trainee-bqf/${application_no}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

}

export default new CourseEnrollmentService();
