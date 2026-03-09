export interface FAQItemData {
  id: string;
  title: string;
  content: React.ReactNode;
}

export const faqItems: FAQItemData[] = [
  {
    id: 'faye-definition',
    title: 'What is Faye?',
    content: (
      <>
        <p>
          Faye is an AI emotional regulation companion that helps you understand
          and manage your emotions through private, personalized conversations.
        </p>
        <br />
        <p>
          It&apos;s built for moments when you&apos;re feeling anxious,
          overwhelmed, stressed, or stuck and you need a safe space to process
          what&apos;s going on. No appointments. No pressure. Just support when
          you need it.
        </p>
        <br />
        <p>
          Faye follows a simple flow:{' '}
          <strong>
            Talk about what you&apos;re feeling &rarr; Understand your emotional
            patterns &rarr; Learn regulation techniques
          </strong>
        </p>
        <br />
        <p>
          Instead of giving generic advice, Faye helps you recognize what
          triggers your emotions and teaches you practical CBT-based techniques
          to regulate them in real-time.
        </p>
      </>
    ),
  },
  {
    id: 'faye-help',
    title: 'How can Faye help me regulate my emotions?',
    content: (
      <>
        <p>
          Faye helps you take control of your emotions through three key steps:
        </p>
        <br />
        <ol>
          <li>
            <strong>Recognize</strong>: Identify what you&apos;re feeling and
            what triggered it
          </li>
          <li>
            <strong>Understand</strong>: Explore patterns in your emotional
            responses
          </li>
          <li>
            <strong>Regulate</strong>: Learn and practice CBT techniques like
            breathing exercises, cognitive reframing, and grounding
          </li>
        </ol>
        <br />
        <p>
          Whether you&apos;re dealing with anxiety spirals, anger outbursts,
          overwhelming sadness, or stress, Faye guides you through proven
          emotional regulation strategies at your own pace.
        </p>
        <br />
        <p>
          The more you use Faye, the better it understands your unique emotional
          patterns and adapts its support to what works for you.
        </p>
      </>
    ),
  },
  {
    id: 'faye-reasons',
    title: 'What is emotional regulation and why does it matter?',
    content: (
      <>
        <p>
          Emotional regulation is your ability to understand, manage, and
          respond to your emotions in healthy ways rather than being controlled
          by them.
        </p>
        <br />
        Good emotional regulation means:
        <br />
        <ul className="list-check [&>li]:my-2 [&>li]:ml-4">
          <li>&nbsp;Calming yourself when anxious or overwhelmed</li>
          <li>&nbsp;Processing anger without destructive reactions</li>
          <li>&nbsp;Managing stress before it becomes burnout</li>
          <li>&nbsp;Recognizing emotional patterns before they spiral</li>
        </ul>
        <br />
        <p>
          Poor emotional regulation often shows up as mood swings, emotional
          outbursts, constant overwhelm, avoidance, or feeling &quot;out of
          control.&quot;
        </p>
        <br />
        <p>
          Faye teaches you practical techniques to strengthen your emotional
          regulation skills through consistent practice and personalized
          support.
        </p>
      </>
    ),
  },
  {
    id: 'ai-help-emotions',
    title: 'Can AI really help with emotions?',
    content: (
      <>
        <p>
          AI doesn&apos;t feel emotions, but it can recognize emotional patterns
          and guide you through proven regulation techniques.
        </p>
        <br />
        Faye is designed to:
        <br />
        <ul className="list-check [&>li]:my-2 [&>li]:ml-4">
          <li>&nbsp;Identify signs of emotional distress in your language</li>
          <li>&nbsp;Remember your personal triggers and patterns over time</li>
          <li>&nbsp;Guide you through structured CBT exercises</li>
          <li>
            &nbsp;Provide immediate support when emotions feel overwhelming
          </li>
        </ul>
        <br />
        <p>
          Think of Faye like a workout app for emotional fitness &mdash; it
          doesn&apos;t replace a personal trainer (therapist), but it gives you
          structured guidance and consistent practice that builds real skills.
        </p>
        <br />
        <p>
          The techniques Faye teaches are the same evidence-based methods used
          in therapy, just made accessible 24/7.
        </p>
      </>
    ),
  },
  {
    id: 'faye-effective',
    title: 'Is Faye effective?',
    content: (
      <>
        <p>
          Faye is designed to help you build stronger emotional regulation
          skills through consistent practice and evidence-based techniques.
        </p>
        <br />
        Many users report feeling:
        <br />
        <ul className="list-check [&>li]:my-2 [&>li]:ml-4">
          <li>&nbsp;More aware of their emotional triggers</li>
          <li>&nbsp;Better able to calm themselves during anxious moments</li>
          <li>&nbsp;Less controlled by intense emotions</li>
          <li>&nbsp;More confident using CBT techniques in daily life</li>
        </ul>
        <br />
        <p>
          Faye works best when used regularly &mdash; think of it as emotional
          fitness training. The more you practice regulation techniques with
          Faye, the more natural they become.
        </p>
        <br />
        <p>
          While Faye isn&apos;t clinical therapy, it provides structured,
          CBT-informed support that many people find helpful for managing
          everyday emotional challenges.
        </p>
      </>
    ),
  },
  {
    id: 'how-long-results',
    title: 'How long does it take to see results?',
    content: (
      <>
        <p>
          This varies by person, but many users notice shifts within the first
          week:
        </p>
        <br />
        <p>
          <strong>Immediate (first session):</strong>
        </p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-4">
          <li>Feeling heard and less alone</li>
          <li>Learning your first regulation technique</li>
          <li>Calming during an anxious moment</li>
        </ul>
        <br />
        <p>
          <strong>Within 1&ndash;2 weeks:</strong>
        </p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-4">
          <li>Better awareness of emotional triggers</li>
          <li>More comfortable using regulation techniques</li>
          <li>Noticing patterns in your reactions</li>
        </ul>
        <br />
        <p>
          <strong>Within 1 month:</strong>
        </p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-4">
          <li>Using techniques naturally</li>
          <li>Catching emotional spirals earlier</li>
          <li>Feeling more in control of your responses</li>
        </ul>
        <br />
        <p>
          <strong>Long-term (2&ndash;3+ months):</strong>
        </p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-4">
          <li>Stronger baseline emotional resilience</li>
          <li>Automatic use of regulation skills</li>
          <li>Fewer intense emotional episodes</li>
        </ul>
        <br />
        <p>
          Like any skill, emotional regulation improves with consistent
          practice. Daily or regular use accelerates progress.
        </p>
      </>
    ),
  },
  {
    id: 'data-safety',
    title: 'Is my data safe with Faye?',
    content: (
      <>
        <p>
          Yes. Protecting your privacy is our top priority, especially when
          sharing vulnerable emotional experiences.
        </p>
        <br />
        <p>
          Your conversations are encrypted using industry-standard security
          practices, and we follow strict data protection principles, including
          GDPR. Our systems are designed to align with HIPAA-level privacy and
          security standards.
        </p>
        <br />
        <p>
          Your emotional data belongs to you. We never sell or share your
          information with third parties. Period.
        </p>
        <br />
        <p>
          You stay in control of your data and conversation history, and your
          information is used only to support your personalized experience.
          Because emotional safety starts with trust.
        </p>
      </>
    ),
  },
  {
    id: 'topics-to-talk',
    title: 'What can I talk to Faye about?',
    content: (
      <>
        <p>
          You can talk about any emotion or situation that&apos;s affecting you.
        </p>
        <br />
        <p>Common topics:</p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-4">
          <li>Anxiety and worry</li>
          <li>Overwhelm and stress</li>
          <li>Anger and frustration</li>
          <li>Sadness or low mood</li>
          <li>Relationship conflicts</li>
          <li>Work pressure</li>
          <li>Self-doubt and criticism</li>
          <li>Life transitions</li>
          <li>Loneliness</li>
        </ul>
        <br />
        <p>
          Faye helps you understand what you&apos;re feeling, identify patterns,
          and learn techniques to regulate those emotions more effectively.
        </p>
        <br />
        <p>
          There&apos;s no &quot;right&quot; way to start &mdash; just share
          what&apos;s on your mind, and Faye will guide the conversation from
          there.
        </p>
      </>
    ),
  },
  {
    id: 'good-for-anxiety',
    title: 'Is Faye good for anxiety attacks or panic?',
    content: (
      <>
        <p>
          Many people use Faye during anxious moments or when they feel panic
          starting to build.
        </p>
        <br />
        <p>Faye can guide you through:</p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-4">
          <li>Grounding techniques (5-4-3-2-1 sensory awareness)</li>
          <li>Breathing exercises (4-7-8 breathing, box breathing)</li>
          <li>Cognitive techniques to interrupt catastrophic thinking</li>
          <li>Body-based regulation to calm your nervous system</li>
        </ul>
        <br />
        <p>
          <strong>Important:</strong> Faye is designed for everyday anxiety and
          emotional support. If you&apos;re experiencing severe panic attacks,
          ongoing panic disorder, or feel unsafe, please seek immediate
          professional help or contact emergency services.
        </p>
        <br />
        <p>
          For managing general anxiety and preventing escalation, Faye provides
          real-time support that many users find calming and helpful.
        </p>
      </>
    ),
  },
  {
    id: 'different-than-human',
    title: 'How is Faye different from a human therapist?',
    content: (
      <>
        <p>
          Faye is not a replacement for a human therapist &mdash; it&apos;s a
          complementary tool for daily emotional regulation.
        </p>
        <br />
        <p>Key differences:</p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
          <li>
            <strong>Availability</strong>
            <br />
            <p>
              Faye is available 24/7, with no appointments or waiting lists.
            </p>
          </li>
          <li>
            <strong>Purpose</strong>
            <br />
            <p>
              Faye helps you practice emotional regulation techniques and
              process everyday feelings. It does not diagnose, prescribe
              treatment, or provide clinical therapy.
            </p>
          </li>
          <li>
            <strong>Approach</strong>
            <br />
            <p>
              Conversations use CBT-informed techniques focused on emotional
              awareness and regulation skills.
            </p>
          </li>
          <li>
            <strong>Cost</strong>
            <br />
            <p>
              Significantly more affordable than therapy ($10&ndash;15/month vs.
              $100&ndash;200/session).
            </p>
          </li>
          <li>
            <strong>Best used</strong>
            <br />
            <p>
              Between therapy sessions, while waiting for therapy, when therapy
              isn&apos;t accessible, or for daily emotional maintenance.
            </p>
          </li>
          <li>
            <strong>When you need a therapist instead</strong>
            <br />
            <p>
              Trauma, severe mental illness, medication management, crisis
              situations, or when you need licensed clinical care.
            </p>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'alongside-human-therapy',
    title: 'Can I use Faye alongside therapy?',
    content: (
      <>
        <p>Yes. Many people use Faye alongside human therapy.</p>
        <br />
        <p>Faye can be helpful:</p>
        <ul className="list-disc [&>li]:my-2 [&>li]:ml-8">
          <li>
            <strong>Between sessions</strong>: Practice regulation techniques
            your therapist recommended
          </li>
          <li>
            <strong>For immediate support</strong>: When emotions surface
            outside therapy hours
          </li>
          <li>
            <strong>To track patterns</strong>: Notice emotional triggers to
            discuss with your therapist
          </li>
          <li>
            <strong>For daily practice</strong>: Build regulation skills through
            consistent use
          </li>
        </ul>
        <br />
        <p>
          Some users share their Faye insights with their therapist to make
          sessions more productive.
        </p>
        <br />
        <p>
          Faye complements professional therapy &mdash; it doesn&apos;t replace
          it.
        </p>
      </>
    ),
  },
  {
    id: 'pricing',
    title: 'Is Faye free to use?',
    content: (
      <>
        <p>
          Yes. Faye offers a free plan that lets you send up to{' '}
          <strong>10 messages per day</strong>, with no credit card required to
          sign up.
        </p>
        <br />
        <p>
          This gives you a chance to experience how Faye works and see if it
          feels helpful before deciding to upgrade.
        </p>
        <br />
        <p>
          If you choose the premium plan, you&apos;ll unlock{' '}
          <strong>unlimited messages and chat history</strong>, so you can
          explore your thoughts and feelings without daily limits.
        </p>
      </>
    ),
  },
  {
    id: 'multilingual',
    title: 'Can Faye talk in my language?',
    content: (
      <>
        <p>
          Yes. Faye automatically uses your browser&apos;s language to start
          conversations in the language you&apos;re most comfortable with.
        </p>
        <br />
        <p>
          If you ever want to switch, you can simply ask during the
          conversation, for example,{' '}
          <em>&quot;Can we talk in Spanish?&quot;</em> and Faye will continue in
          that language. Faye supports 50+ languages to help make emotional
          regulation support more accessible and inclusive.
        </p>
        <br />
        <p>
          The goal is to make starting as effortless as possible, so you
          don&apos;t have to think about settings, just start talking in the
          language that feels right to you.
        </p>
      </>
    ),
  },
  {
    id: 'faye-customization',
    title: 'Can I customize my Faye experience?',
    content: (
      <>
        <p>Yes. Faye adapts to you over time.</p>
        <br />
        <p>
          You can guide how conversations feel, whether you prefer short and
          direct responses, deeper explanations, or a more conversational tone.
          You can also adjust the pace depending on how you&apos;re feeling at
          the moment.
        </p>
        <br />
        <p>
          Simply let Faye know during a session, and it will respond
          accordingly. These preferences are applied only to your experience,
          helping each conversation feel more natural, comfortable, and aligned
          with your needs.
        </p>
      </>
    ),
  },
  {
    id: 'crisis-support',
    title: "What if I'm in a crisis?",
    content: (
      <>
        <p>
          <strong>
            If you&apos;re in immediate danger or crisis, please contact
            emergency services or a crisis hotline:
          </strong>
        </p>
        <br />
        <ul>
          <li>
            <strong>US</strong>: 988 Suicide &amp; Crisis Lifeline (call or text
            988)
          </li>
          <li>
            <strong>UK</strong>: 116 123 (Samaritans)
          </li>
          <li>
            <strong>International</strong>: findahelpline.com
          </li>
        </ul>
        <br />
        <p>
          Faye is designed for everyday emotional support and regulation skills,
          not crisis intervention.
        </p>
        <br />
        <p>
          If you share something indicating a crisis, Faye will encourage you to
          seek immediate professional help. This isn&apos;t a limitation &mdash;
          it&apos;s a safety feature.
        </p>
        <br />
        <p>
          For non-emergency but serious concerns (self-harm thoughts, severe
          depression, trauma), please consult a licensed mental health
          professional.
        </p>
      </>
    ),
  },
  {
    id: 'safe-for-mental-health',
    title: 'Is Faye safe for my mental health?',
    content: (
      <>
        <p>
          Yes. Faye is designed to be a supportive and responsible tool for
          emotional regulation.
        </p>
        <br />
        <p>
          It does not provide medical diagnoses, replace therapy, or push
          specific decisions. Instead, it helps you explore your emotions,
          understand your patterns, and practice structured, CBT-informed
          regulation techniques in a safe and respectful way.
        </p>
        <br />
        <p>
          Faye has been developed with input from mental health professionals
          and follows ethical guidelines to reduce the risk of harmful or
          inappropriate responses. If conversations surface serious distress or
          safety concerns, users are encouraged to seek support from qualified
          professionals or local emergency services.
        </p>
      </>
    ),
  },
  {
    id: 'medication-replacement',
    title: 'Is Faye a replacement for medication?',
    content: (
      <>
        <p>
          No. Faye does not replace psychiatric medication or medical treatment.
        </p>
        <br />
        <p>
          If you&apos;re on medication for anxiety, depression, or other
          conditions, continue taking it as prescribed. Faye can complement your
          treatment by helping you practice emotional regulation skills.
        </p>
        <br />
        <p>
          If you&apos;re considering starting or stopping medication, please
          consult with a psychiatrist or medical provider &mdash; never make
          medication decisions based on Faye conversations.
        </p>
        <br />
        <p>Faye is a self-care tool, not medical care.</p>
      </>
    ),
  },
];
