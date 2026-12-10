import DashboardIndex from "../pages/dashboard/DashboardIndex";
import RoleIndex from "../pages/admin/role/RoleIndex";
import UserIndex from "../pages/admin/user/UserIndex";
import DropdownIndex from "../pages/admin/dropdown/DropdownIndex";
//user profile
import UserProfile from "../pages/auth/profile/UserProfile";
import PasswordChange from "../pages/auth/password/PasswordChange";
import SwitchRole from "../pages/auth/switch/SwitchRole";
//tasklist
import MyTaskList from "../pages/tasklist/MyTaskList";
import GroupTaskList from "../pages/tasklist/GroupTaskList";
import TaskListIndex from "../pages/tasklist/TaskListIndex";

//course announcement paths
import AccreditatedCourse from "../pages/institute/course-announcement/AccreditatedCourse";
import NonAccreditedCourse from "../pages/institute/course-announcement/NonAccreditedCourse";
import RPLAssessmentIndex from "../pages/institute/course-announcement/RPLAssessmentIndex";
import ReAssessmentIndex from "../pages/institute/course-announcement/ReAssessmentIndex";
import AccreditatedRPLCourseTraineeSelectionIndex from "../pages/institute/course-announcement/AccreditatedRPLCourseTraineeSelectionIndex";
import ViewAccreditatedRPLCourseTraineeSelectionIndex from "../pages/institute/course-announcement/ViewAccreditatedRPLCourseTraineeSelectionIndex";
import NonAccreditedCourseTraineeSelection from "../pages/institute/course-announcement/NonAccreditedCourseTraineeSelection";
import ReAssessmentTraineeSelectionIndex from "../pages/institute/course-announcement/ReAssessmentTraineeSelectionIndex";
import ViewReAssessmentTraineeSelectionIndex from "../pages/institute/course-announcement/ViewReAssessmentTraineeSelectionIndex";

//resource-management
import StaffManagement from "../pages/institute/resource-management/StaffManagement";
import AnnualBudget from "../pages/institute/resource-management/AnnualBudget";
import AnnualExpenditure from "../pages/institute/resource-management/AnnualExpenditure";
import MonitoringReport from "../pages/institute/resource-management/MonitoringReport";
//track application
import TrackApplicationStatusIndex from "../pages/track/TrackApplicationStatusIndex";

//registration
import AccreditedCourseRegistration from "../pages/institute/registration/AccreditedCourseRegistration";
import NonAccreditedCourseRegistration from "../pages/institute/registration/NonAccreditedCourseRegistration";
import ViewAccreditedCourseRegistration from "../pages/institute/registration/ViewAccreditedCourseRegistration";
import ViewNonAccreditedCourseRegistration from "../pages/institute/registration/ViewNonAccreditedCourseRegistration";
import InstituteChange from "../pages/institute/registration/InstituteChange";
import SelfAssessmentReport from "../pages/institute/registration/SelfAssessmentReport";
import ViewSelfAssessmentReport from "../pages/institute/registration/ViewSelfAssessmentReport";

//publications & forms (TVET QC)
import PublicationFormsIndex from "../pages/publication-forms/PublicationFormsIndex";
import PublicNoticesIndex from "../pages/public-notices/PublicNoticesIndex";
import FeedbackComplaintsIndex from "../pages/feedback-complaints/FeedbackComplaintsIndex";

//curriculum
import CurriculumIndex from "../pages/curriculum/CurriculumIndex";
import ViewCurriculumIndex from "../pages/curriculum/ViewCurriculumIndex";

//apply for tot and qms certification
import ApplyQmsCertification from "../pages/institute/ApplyQmsCertification";
import TrackTrainee from "../pages/institute/TrackTrainee";
// Tracer
import TracerQuestionGenerator from "../pages/dwps/tracer/TracerQuestionGenerator";
import SendTracerIndex from "../pages/dwps/tracer/SendTracerIndex";
import ResponseTracerIndex from "../pages/dwps/tracer/ResponseTracerIndex";
import GenerateTracerIndex from "../pages/dwps/tracer/GenerateTracerIndex";
//registration and proposal view
import ViewInstituteSesCentreAssessmentCentreProposal from "../pages/public/proposal/ViewInstituteSesCentreAssessmentCentreProposal";
import ViewInstituteSesCentreAssessmentCentre from "../pages/public/registration/ViewInstituteSesCentreAssessmentCentre";
import ViewAssessorAccreditorQMSAuditor from "../pages/public/registration/ViewAssessorAccreditorQMSAuditor";
import InstituteSesCentreAssessmentCentreRenewal from "../pages/renewal/InstituteSesCentreAssessmentCentreRenewal";
import ViewInstituteSesCentreAssessmentCentreRenewal from "../pages/renewal/ViewInstituteSesCentreAssessmentCentreRenewal";
import ViewInstituteChange from "../pages/institute/registration/ViewInstituteChange";
//tot
import CreateTotIndex from "../pages/dwps/tot/CreateTotIndex";
import ApplyTrainerToTProgram from "../pages/dwps/tot/ApplyTrainerToTProgram";
import ViewApplyTrainerToTProgram from "../pages/dwps/tot/ViewApplyTrainerToTProgram";
import GenerateToTCertificate from "../pages/dwps/tot/GenerateToTCertificate";

//notification
import NotificationIndex from "../pages/notification/NotificationIndex";

//Certificate
import TraineeCertificateIndex from "../pages/certificate/TraineeCertificateIndex";
import RegistrationCertificateIndex from "../pages/certificate/RegistrationCertificateIndex";
import AccreditationBQFProgrammeIndex from "../pages/certificate/AccreditationBQFProgrammeIndex";
import CertificatePrintingIndex from "../pages/certificate/CertificatePrintingIndex";
//birms
import BirmsAgencyPaymentIndex from "../pages/birms/private/BirmsAgencyPaymentIndex";
import BirmsInstitutePaymentIndex from "../pages/birms/private/BirmsInstitutePaymentIndex";
import CommonBirmsPayment from "../pages/birms/private/CommonBirmsPayment";
//master
import SectorOccupationIndex from "../pages/master/SectorOccupationIndex";
import ServiceMasterIndex from "../pages/master/ServiceMasterIndex";
import QualityStandardCheckListIndex from "../pages/master/QualityStandardCheckListIndex";

//reports
import InstituteReportIndex from "../pages/report/InstituteReportIndex";
import CourseReportIndex from "../pages/report/CourseReportIndex";
import TraineeReportIndex from "../pages/report/TraineeReportIndex";
import TrainerReportListIndex from "../pages/report/TrainerReportListIndex";
import AssessmentReportIndex from "../pages/report/AssessmentReportIndex";
import AssessorAccreditorAuditorReport from "../pages/report/AssessorAccreditorAuditorReport";
import BQFRPLNonBQFProgrammesReport from "../pages/report/BQFRPLNonBQFProgrammesReport";

//BQPCA routes
import MonitoringAssessmentIndex from "../pages/bqpca/monitoring/MonitoringAssessmentIndex";
import InstituteMonitoringIndex from "../pages/bqpca/monitoring/InstituteMonitoringIndex";
import ViewInstituteMonitoringIndex from "../pages/bqpca/monitoring/ViewInstituteMonitoringIndex";
import ProgramMonitoringIndex from "../pages/bqpca/monitoring/ProgramMonitoringIndex";
import InstituteProgramMonitoringIndex from "../pages/bqpca/monitoring/InstituteProgramMonitoringIndex";
import ViewProgramMonitoringIndex from "../pages/bqpca/monitoring/ViewProgramMonitoringIndex";
//ses centre
import ChangeSesCentreIndex from "../pages/ses-centre/registration/ChangeSesCentreIndex";
import SubjectIndex from "../pages/ses-centre/registration/SubjectIndex";
import TutorIndex from "../pages/ses-centre/registration/TutorIndex";
import StudentDetailsReport from "../pages/ses-centre/report/StudentDetailsReport";
import TutorsDetailsReport from "../pages/ses-centre/report/TutorsDetailsReport";
import StudentEnrollmentIndex from "../pages/ses-centre/registration/StudentEnrollmentIndex";
import ViewSubjectIndex from "../pages/ses-centre/registration/ViewSubjectIndex";
import ViewTutorIndex from "../pages/ses-centre/registration/ViewTutorIndex";
//assessment-centre
import ChangeAssessmentCentre from "../pages/assessment-centre/registration/ChangeAssessmentCentre";
import ProgramRegistration from "../pages/assessment-centre/registration/ProgramRegistration";
import AssessmentCentreResult from "../pages/assessment-centre/assessment-result/AssessmentCentreResult";
//registration
import AddTrainerIndex from "../pages/trainer/AddTrainerIndex";
import ViewAddTrainerIndex from "../pages/trainer/ViewAddTrainerIndex";

//NCS Management
import CreateNcsIndex from "../pages/bqpca/nac/CreateNcsIndex";
//On-Job Training
import OnJobTrainingIndex from "../pages/dwps/ojt/OnJobTrainingIndex";
import OnCampusJobPlacement from "../pages/dwps/ojt/OnCampusJobPlacement";
import TrainingJobPlacementReportIndex from "../pages/dwps/ojt/TrainingJobPlacementReportIndex";
//assessment
import RegularIndex from "../pages/assessment/RegularIndex";
//cmfg
import CmfgMonitoringIndex from "../pages/dwps/cmfg/CmfgMonitoringIndex";
import ViewCmfgMonitoringIndex from "../pages/dwps/cmfg/ViewCmfgMonitoringIndex";

export const privateRoutes = [
  {
    path: "/",
    element: <DashboardIndex />,
  },

  {
    path: "admin",
    children: [
      { path: "create-role", element: <RoleIndex /> },
      { path: "create-user", element: <UserIndex /> },
    ],
  },
  {
    path: "dropdown-management",
    children: [{ path: "create-dropdown", element: <DropdownIndex /> }],
  },
  {
    path: "master",
    children: [
      { path: "sector-occupation-index", element: <SectorOccupationIndex /> },
      { path: "service-master-index", element: <ServiceMasterIndex /> },
      {
        path: "quality-standard-checklist-index",
        element: <QualityStandardCheckListIndex />,
      },
    ],
  },

  {
    path: "user",
    children: [
      { path: "user-profile", element: <UserProfile /> },
      { path: "change-password", element: <PasswordChange /> },
      { path: "switch-role", element: <SwitchRole /> },
    ],
  },

  {
    path: "tasklist",
    children: [
      { path: "task-details-index", element: <TaskListIndex /> },
      { path: "group-task-index", element: <GroupTaskList /> },
      { path: "my-task-index", element: <MyTaskList /> },
      {
        path: "view-proposal/:applicationNo",
        element: <ViewInstituteSesCentreAssessmentCentreProposal />,
      },
      {
        path: "view-registration/:applicationNo",
        element: <ViewInstituteSesCentreAssessmentCentre />,
      },
      {
        path: "view-assessoraccreditorqmsquditor/:applicationNo",
        element: <ViewAssessorAccreditorQMSAuditor />,
      },
      {
        path: "view-assessoraccreditorqmsquditor/:applicationNo",
        element: <ViewAssessorAccreditorQMSAuditor />,
      },
      {
        path: "view-non-accredited-course/:applicationNo",
        element: <ViewNonAccreditedCourseRegistration />,
      },
      {
        path: "view-curriculum-index/:applicationNo",
        element: <ViewCurriculumIndex />,
      },
      {
        path: "view-accredited-course/:applicationNo",
        element: <ViewAccreditedCourseRegistration />,
      },
      {
        path: "view-cmfg-monitoring-index/:applicationNo",
        element: <ViewCmfgMonitoringIndex />,
      },
      {
        path: "view-self-assessment-report/:applicationNo",
        element: <ViewSelfAssessmentReport />,
      },
      {
        path: "view-trainee-selection/:applicationNo",
        element: <ViewAccreditatedRPLCourseTraineeSelectionIndex />,
      },
      {
        path: "view-reassessment-trainee-selection/:applicationNo",
        element: <ViewReAssessmentTraineeSelectionIndex />,
      },
      {
        path: "view-institute-monitoring-index/:applicationNo",
        element: <ViewInstituteMonitoringIndex />,
      },
      {
        path: "view-program-monitoring-index/:applicationNo",
        element: <ViewProgramMonitoringIndex />,
      },
      {
        path: "view-apply-trainer-tot-program/:applicationNo",
        element: <ViewApplyTrainerToTProgram />,
      },
      {
        path: "view-institute-ses-centre-renewal/:applicationNo",
        element: <ViewInstituteSesCentreAssessmentCentreRenewal />,
      },
      {
        path: "view-institute-change/:applicationNo",
        element: <ViewInstituteChange />,
      },
      {
        path: "view-subject-index/:applicationNo",
        element: <ViewSubjectIndex />,
      },
      { path: "view-tutor-index/:applicationNo", element: <ViewTutorIndex /> },
      {
        path: "view-add-trainer-index/:applicationNo",
        element: <ViewAddTrainerIndex />,
      },
    ],
  },
  {
    path: "renewal",
    children: [
      {
        path: ":renewalType/:serviceId",
        element: <InstituteSesCentreAssessmentCentreRenewal />,
      },
    ],
  },
  {
    path: "ses-centre",
    children: [
      { path: "change-ses-centre", element: <ChangeSesCentreIndex /> },
      { path: "subject-index", element: <SubjectIndex /> },
      { path: "tutor-index", element: <TutorIndex /> },
      { path: "student-details-report", element: <StudentDetailsReport /> },
      { path: "tutors-details-report", element: <TutorsDetailsReport /> },
    ],
  },
  {
    path: "assessment-centre",
    children: [
      { path: "change-assessment-centre", element: <ChangeAssessmentCentre /> },
      { path: "program-registration", element: <ProgramRegistration /> },
      { path: "result", element: <AssessmentCentreResult /> },
    ],
  },
  {
    path: "curriculum",
    children: [
      {
        path: "curriculum-index",
        element: <CurriculumIndex />,
      },
    ],
  },
  {
    path: "assessment-index",
    children: [
      {
        path: "regular-index",
        element: <RegularIndex />,
      },
    ],
  },
  {
    path: "ojt",
    children: [
      {
        path: "job-training-index",
        element: <OnJobTrainingIndex />,
      },
      {
        path: "campus-job-placement",
        element: <OnCampusJobPlacement />,
      },
      {
        path: "training-job-placement-report",
        element: <TrainingJobPlacementReportIndex />,
      },
    ],
  },
  {
    path: "registration",
    children: [
      {
        path: "non-accredited-course",
        element: <NonAccreditedCourseRegistration />,
      },
      { path: "accredited-course", element: <AccreditedCourseRegistration /> },
      { path: "add-trainer", element: <AddTrainerIndex /> },
      { path: "institute-change", element: <InstituteChange /> },
      { path: "self-assessment-report", element: <SelfAssessmentReport /> },
      { path: "student-enrollment", element: <StudentEnrollmentIndex /> },
    ],
  },
  {
    path: "announcement",
    children: [
      { path: "accredited-course", element: <AccreditatedCourse /> },
      { path: "non-accredited-course", element: <NonAccreditedCourse /> },
      { path: "rpl-assessment", element: <RPLAssessmentIndex /> },
      { path: "reassessment", element: <ReAssessmentIndex /> },
      {
        path: "course-trainee-selection/:applicationNo",
        element: <AccreditatedRPLCourseTraineeSelectionIndex />,
      },
      {
        path: "non-accredited-course-trainee-selection/:applicationNo",
        element: <NonAccreditedCourseTraineeSelection />,
      },
      {
        path: "reassessment-trainee-selection/:applicationNo/:programmeId",
        element: <ReAssessmentTraineeSelectionIndex />,
      },
    ],
  },
  {
    path: "resource-management",
    children: [
      { path: "staff-management-index", element: <StaffManagement /> },
      { path: "annual-budget", element: <AnnualBudget /> },
      { path: "annual-expenditure", element: <AnnualExpenditure /> },
      { path: "monitoring-report", element: <MonitoringReport /> },
    ],
  },
  {
    path: "tracer",
    children: [
      {
        path: "generate-tracer-questions",
        element: <TracerQuestionGenerator />,
      },
      { path: "generate-tracer-index", element: <GenerateTracerIndex /> },
      { path: "send-tracer", element: <SendTracerIndex /> },
      { path: "response-tracer", element: <ResponseTracerIndex /> },
    ],
  },
  {
    path: "cmfg",
    children: [
      { path: "cmfg-monitoring-index", element: <CmfgMonitoringIndex /> },
    ],
  },
  {
    path: "notification",
    children: [{ path: "notification-index", element: <NotificationIndex /> }],
  },
  {
    path: "monitor-bqpca",
    children: [
      {
        path: "monitoring-assessment-index",
        element: <MonitoringAssessmentIndex />,
      },
      {
        path: "institute-monitoring-index",
        element: <InstituteMonitoringIndex />,
      },
      {
        path: "program-monitoring-index",
        element: <ProgramMonitoringIndex />,
      },
      {
        path: "institute-program-monitoring-index",
        element: <InstituteProgramMonitoringIndex />,
      },
    ],
  },
  {
    path: "tot",
    children: [
      { path: "create-index", element: <CreateTotIndex /> },
      { path: "apply-trainer-tot-index", element: <ApplyTrainerToTProgram /> },
      { path: "generate-tot-certificate", element: <GenerateToTCertificate /> },
    ],
  },
  {
    path: "report",
    children: [
      { path: "institute-report-index", element: <InstituteReportIndex /> },
      { path: "course-report-index", element: <CourseReportIndex /> },
      { path: "trainee-report-index", element: <TraineeReportIndex /> },
      { path: "trainer-report-index", element: <TrainerReportListIndex /> },
      { path: "assessment-report-index", element: <AssessmentReportIndex /> },
      {
        path: "assessor-accreditor-auditor-report",
        element: <AssessorAccreditorAuditorReport />,
      },
      {
        path: "bqf-rpl-nonbqf-programmes-report",
        element: <BQFRPLNonBQFProgrammesReport />,
      },
    ],
  },
  {
    path: "track",
    children: [
      { path: "application-status", element: <TrackApplicationStatusIndex /> },
    ],
  },
  {
    path: "birms",
    children: [
      {
        path: "institute-payment-index",
        element: <BirmsInstitutePaymentIndex />,
      },
      { path: "agency-payment-index", element: <BirmsAgencyPaymentIndex /> },
      {
        path: "common-payment-index/:applicationNo/:serviceCode/:taxPayerNo/:taxPayerEmail/:taxPayerMobileNo/:taxPayerName/:instituteId",
        element: <CommonBirmsPayment />,
      },
    ],
  },
  {
    path: "certificate",
    children: [
      { path: "bqf-certificate", element: <TraineeCertificateIndex /> },
      {
        path: "registration-certificate",
        element: <RegistrationCertificateIndex />,
      },
      {
        path: "programme-accreditation-certificate",
        element: <AccreditationBQFProgrammeIndex />,
      },
      {
        path: "certificate-printing-index",
        element: <CertificatePrintingIndex />,
      },
    ],
  },
  {
    path: "ncs",
    children: [{ path: "create-index", element: <CreateNcsIndex /> }],
  },
  //without children
  { path: "/apply-qms-certification", element: <ApplyQmsCertification /> },
  { path: "/track-trainee", element: <TrackTrainee /> },
  { path: "/publication-forms", element: <PublicationFormsIndex /> },
  { path: "/public-notices", element: <PublicNoticesIndex /> },
  { path: "/feedback-complaints", element: <FeedbackComplaintsIndex /> },
];
