import AssessmentList from '@/components/assessments/AssessmentList';
import CourseOverview from '@/components/courses/CourseOverview';
import NewAssessmentDialog from '@/components/assessments/NewAssessmentDialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTerm } from '@/hooks/useTerm';
import { useParams } from 'react-router';

export default function CourseDetails() {
  const { termId, courseId } = useParams();
  // Uses the term's cached data; the course is picked out of it below
  const { data: term, isPending, isError } = useTerm(termId);

  if (isPending) return <p>Loading course...</p>;
  if (isError) return <p>Couldn't load your course. Please try again.</p>;

  const course = term.courses.find((c) => c.id === courseId);
  if (!course) return <p>Course not found.</p>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{course.title}</h1>
        </div>
        <NewAssessmentDialog termId={term.id} courseId={course.id} />
      </div>
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
          <TabsTrigger value="weeks">Weeks</TabsTrigger>
          <TabsTrigger value="grades">Grades</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <CourseOverview assessments={course.assessments} />
        </TabsContent>
        <TabsContent value="assessments">
          <AssessmentList assessments={course.assessments} />
        </TabsContent>
        <TabsContent value="weeks"></TabsContent>
        <TabsContent value="grades"></TabsContent>
      </Tabs>
    </div>
  );
}
