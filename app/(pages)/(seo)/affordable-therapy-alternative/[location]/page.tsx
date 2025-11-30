import Link from 'next/link';

import locations from '@lib/locations';

export async function generateStaticParams() {
  return locations.map(location => ({ location }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const searchParams = await params;
  const cityName = formatCityName(searchParams.location);

  return {
    title: `Affordable Mental Support in ${cityName} | Aitherapy`,
    description: `Aitherapy offers 24/7 affordable, accessible mental support for residents in ${cityName}. Get instant help without waitlists or high therapy costs.`,
    openGraph: {
      title: `Affordable Mental Support in ${cityName} | Aitherapy`,
      description: `24/7 mental health support in ${cityName}. A more affordable alternative to traditional therapy.`,
      url: `https://aitherapy.care/affordable-therapy-alternative/${searchParams.location}`,
    },
  };
}

function formatCityName(city: string) {
  return city.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export default async function AffordableTherapyAlternativeInLocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const searchParams = await params;
  const locationName = formatCityName(searchParams.location);

  return (
    <article className="px-global-x-sm lg:px-global-x-lg prose-a:text-white prose-a:no-underline">
      <h1>24/7 Affordable Mental Wellness Support in {locationName}</h1>
      <p>
        If you live in {locationName} and need mental support without the long
        waiting times or high costs of traditional therapy, Aitherapy is here
        for you. Our AI-powered support is available 24/7, fully private, and
        far more affordable than in-person therapy sessions. Whether you&apos;re
        dealing with stress, anxiety, burnout, or emotional overwhelm, Aitherapy
        provides instant support whenever you need it.
      </p>

      <h2>Why Aitherapy Works for {locationName}</h2>
      <p>
        Getting professional mental help in {locationName} can be expensive and
        difficult to access, with waitlists often stretching for weeks or
        months. Aitherapy is designed to provide instant & affordable
        conversational support:
      </p>
      <ul className="list-check">
        <li>
          <strong>Always-on support:</strong> talk to your AI-powered CBT coach
          anytime, day or night
        </li>
        <li>
          <strong>Evidence-based techniques:</strong> Aitherapy is trained with
          CBT techniques under the guidance of real therapists and with strong
          references to scientific publications
        </li>
        <li>
          <strong>Completely private:</strong> your conversations are
          confidential and fully secure
        </li>
        <li>
          <strong>Instant availability:</strong> no appointments, no waiting
          rooms, no scheduling
        </li>
        <li>
          <strong>Budget-friendly plans:</strong> get high-quality mental
          wellness support at a fraction of traditional therapy costs
        </li>
      </ul>

      <h2>A More Affordable Alternative</h2>
      <p>
        Traditional therapy in {locationName} can cost anywhere from $100 to
        $250+ per session, making consistent mental health support difficult for
        many people. Aitherapy gives you continuous and instant access to
        guidance and clarity for free. You can also subscribe to the Aitherapy
        Premium to get unlimited mental wellness support for a small monthly
        price or a discounted yearly price. Both plans often cost less than a
        single therapy session.
      </p>

      <h2>Start Feeling Better Today</h2>
      <p>
        You don&apos;t need to wait days or weeks to feel better. Aitherapy can
        give you the conversational support you need in seconds, anytime and
        anywhere.
      </p>

      <section className="flex w-full justify-center">
        <Link
          href="/free"
          className="border-primary bg-primary rounded-full border-2 px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:px-4 xl:text-base"
        >
          Start Talking!
        </Link>
      </section>
    </article>
  );
}
