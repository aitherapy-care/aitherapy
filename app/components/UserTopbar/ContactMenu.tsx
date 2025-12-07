import Link from 'next/link';

import { faComment, faComments } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type SidebarContactProps = {
  email: string;
  name: string;
};

export default function ContactMenu({ email, name }: SidebarContactProps) {
  return (
    <>
      <span className="mt-16 px-8 text-center text-lg font-semibold md:text-left">
        Contact Aitherapy
      </span>
      <div className="flex flex-col gap-4 px-8">
        <Link
          href={`https://form.jotform.com/242607579855168?name=${name || ''}&email=${email}`}
          className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
          rel="noopener noreferrer"
          target="_blank"
        >
          <FontAwesomeIcon
            className="text-primary mr-2"
            icon={faComment}
          ></FontAwesomeIcon>
          Give Feedback
        </Link>
        <Link
          href="https://calendly.com/ali-aitherapy/15min"
          className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-200"
          rel="noopener noreferrer"
          target="_blank"
        >
          <FontAwesomeIcon
            className="text-primary mr-2"
            icon={faComments}
          ></FontAwesomeIcon>
          Talk to the Team Behind Aitherapy
        </Link>
      </div>
      <p className="mt-4 px-4 text-center text-balance">
        For any questions or suggestions, feel free to reach out to us at{' '}
        <strong>support@aitherapy.care</strong>.
      </p>
    </>
  );
}
