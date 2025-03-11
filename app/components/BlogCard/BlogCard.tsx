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
      className="flex flex-col gap-4 justify-between rounded-3xl bg-primary bg-opacity-10 no-underline py-4 px-4"
    >
      <span className="text-base text-black font-semibold md:text-[20px]">{title}</span>
      <div className="flex gap-4 text-[14px] text-black font-medium md:text-base">
        <span>{author}</span>
        <span>{date}</span>
      </div>
    </Link>
  );
}
