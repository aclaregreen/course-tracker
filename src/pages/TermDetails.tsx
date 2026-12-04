import AssessmentList from '@/components/assessments/AssessmentList';
import NewCourseDialog from '@/components/courses/NewCourseDialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTerm } from '@/hooks/useTerm';
import { calculateGrade, formatGrade } from '@/lib/assessments';
import { Link, useParams } from 'react-router';

export default function TermDetails() {
  const { termId } = useParams();
  const { data: term, isPending, isError } = useTerm(termId);

  if (isPending) return <p>Loading term...</p>;
  if (isError) return <p>Couldn't load your term. Please try again.</p>;

  const assessments = term?.courses.flatMap((c) => c.assessments);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{term.title}</h1>
          <p></p>
        </div>
        <NewCourseDialog termId={term.id} />
      </div>
      <Tabs defaultValue="courses">
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
        </TabsList>

        <TabsContent value="courses">
          {term.courses.length === 0 ? (
            <p>No courses yet</p>
          ) : (
            <div className="card-grid">
              {term.courses.map((course) => (
                <Link
                  key={course.id}
                  to={`/terms/${term.id}/courses/${course.id}`}
                  className="content-card"
                >
                  <div className="content-card-header">
                    <h3 className="content-card-title">{course.title}</h3>
                    <span>
                      {formatGrade(calculateGrade(course.assessments))}
                    </span>
                  </div>
                  <p className="content-card-subtitle">{course.course_code}</p>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="assessments">
          <AssessmentList assessments={assessments} courses={term.courses} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
