import BlogCard from '@components/BlogCard';

export default function BlogHomepage() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold leading-9">
        AI Therapy Insights & Mental Health Solutions
      </h1>
      <h2 className="text-[20px] font-semibold leading-9">
        Explore expert insights on AI therapy, mental wellness, and digital
        mental health innovations. Learn how technology is transforming mental
        health care
      </h2>
      <nav className="grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <BlogCard
          title="Mental Health Support During a Recession: How to Cope Without Breaking the Bank"
          author="Ali Yilmaz"
          date="04/09/2025"
          slug="mental-health-support-during-recession"
        />
        <BlogCard
          title="Cognitive Behavioral Therapy with AI: A New Era of Mental Health Support"
          author="Ali Yilmaz"
          date="02/01/2025"
          slug="cbt-with-ai"
        />
        <BlogCard
          title="Best AI Therapy Tools & Apps for Digital Therapy"
          author="Ali Yilmaz"
          date="01/24/2025"
          slug="digital-mental-health-tools"
        />
        <BlogCard
          title="How AI Therapy Can Help with Anxiety & Stress Management"
          author="Ali Yilmaz"
          date="01/10/2025"
          slug="ai-therapy-for-anxiety"
        />
        <BlogCard
          title="What is AI Therapy? Understanding AI-Powered Mental Health Solutions"
          author="Ali Yilmaz"
          date="01/01/2025"
          slug="ai-therapy-explained"
        />
        <BlogCard
          title="AI Therapy vs. Traditional Therapy: Which One Works Best?"
          author="Ali Yilmaz"
          date="12/10/2024"
          slug="ai-therapy-vs-traditional-therapy"
        />
      </nav>
    </>
  );
}
