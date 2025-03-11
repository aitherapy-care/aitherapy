import Link from 'next/link';

type BlogCardProps = {
  title: string;
  author: string;
  date: string;
  slug: string;
};

export default function BlogCard({ title, author, date, slug }: BlogCardProps) {
  return (
    <Link
      href={`/ai-therapy-blog/${slug}`}
      className="flex flex-col justify-between gap-4 rounded-3xl bg-primary bg-opacity-10 px-4 py-4 no-underline"
    >
      <span className="text-base font-semibold text-black md:text-[20px]">
        {title}
      </span>
      <div className="flex gap-4 text-[14px] font-medium text-black md:text-base">
        <span>{author}</span>
        <span>{date}</span>
      </div>
    </Link>
  );
}
