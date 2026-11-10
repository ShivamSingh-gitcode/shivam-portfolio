export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">

        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-cyan-600/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/20 blur-3xl" />

        <div className="relative z-10 max-w-5xl text-center">

          <img
            src="/shivam.jpg"
            alt="Shivam Singh"
            className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto mb-8 object-cover border-4 border-violet-500 shadow-[0_0_50px_rgba(139,92,246,0.5)]"
          />

          <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Shivam Singh
          </h1>

          <h2 className="text-2xl md:text-3xl text-zinc-200 mb-3">
            Aspiring Software Engineer
          </h2>

          <p className="text-violet-400 font-medium mb-6">
            DSA Enthusiast • AI Explorer • Problem Solver
          </p>

          <p className="max-w-3xl mx-auto text-zinc-400 text-lg leading-8 mb-10">
            I am a third-year B.Tech student with a strong interest in software development and technology. 
            I have a foundation in programming, data structures, and algorithms, along with an interest in 
            developing practical web applications.
            I enjoy learning new technologies, solving complex problems, and working on projects that 
            address real-world challenges.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <a
              href="/Shivam_resume.pdf"
              download
              className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition"
            >
              Resume
            </a>

            <a
              href="https://github.com/ShivamSingh-gitcode"
              target="_blank"
              className="px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-700 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/rajputshivamsingh18/"
              target="_blank"
              className="px-6 py-3 rounded-full bg-cyan-600 hover:bg-cyan-700 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://www.leetcode.com/shivam_singh_28/"
              target="_blank"
              className="px-6 py-3 rounded-full border border-zinc-600 hover:bg-zinc-900 transition"
            >
              LeetCode
            </a>
            <a
              href="https://www.codechef.com/users/tech_elite"
              target="_blank"
              className="px-6 py-3 rounded-full border border-zinc-600 hover:bg-zinc-900 transition"
            >
              CodeChef
            </a>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <h3 className="text-3xl font-bold text-violet-400">300+</h3>
              <p className="text-zinc-400">Problems Solved</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <h3 className="text-3xl font-bold text-cyan-400">2</h3>
              <p className="text-zinc-400">AWS Certifications</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <h3 className="text-3xl font-bold text-pink-400">8.23</h3>
              <p className="text-zinc-400">CGPA</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <h3 className="text-3xl font-bold text-green-400">1+</h3>
              <p className="text-zinc-400">Projects</p>
            </div>

          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
          <p className="text-zinc-300 leading-8">
            Pre-Final Year B.Tech(Information Technology) student at GL Bajaj Institute of
            Technology and Management with a CGPA of 8.23. Strong foundation in
            C++, Python, Data Structures & Algorithms, Operating Systems,DBMS, OOPS and
            Software Development.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            "C++",
            "Python",
            "JavaScript",
            "SQL",
            "HTML",
            "CSS",
            "Tailwind CSS",
            "Git",
            "GitHub",
            "MySQL",
            "DSA",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

          <h3 className="text-3xl font-bold mb-4">
            KaVach AI
          </h3>

          <p className="text-zinc-300 mb-6">
            Kavach AI is a real-time scam detection platform that analyzes conversation-level
            escalation to identify social engineering attacks. It uses Whisper, NLP, TF-IDF, 
            cosine similarity, and a sequential risk engine to detect manipulation patterns and 
            generate explainable threat alerts before financial fraud occurs.
          </p>

          <div className="flex flex-wrap gap-3">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "Python",
              "OPEn-AI whisper",
              "Scikit-learn & TF-IDF",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-violet-600/20"
              >
                {tech}
              </span>
            ))}
          </div>

        </div>
      </section>

      {/* EDUCATION */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-10">Education</h2>

        <div className="space-y-6">

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <h3 className="font-bold text-xl">
              GL Bajaj Institute of Technology and Management
            </h3>
            <p>B.Tech Information Technology</p>
            <p>CGPA: 8.23</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <h3 className="font-bold">Intermediate (CBSE)</h3>
            <p>85.8%</p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
            <h3 className="font-bold">High School (CBSE)</h3>
            <p>91.6%</p>
          </div>

        </div>
      </section>

      {/* CERTIFICATES */}
<section className="max-w-6xl mx-auto px-6 py-20">
  <h2 className="text-4xl font-bold mb-10">Certificates</h2>

  <div className="grid md:grid-cols-2 gap-6">

    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
      <h3 className="text-xl font-bold mb-3">
        AWS Cloud Foundations
      </h3>

      <p className="text-zinc-400 mb-5">
        AWS Academy • February 2026
      </p>

      <a
        href="/aws-cloud-foundations.pdf"
        target="_blank"
        className="inline-block px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 transition"
      >
        View Certificate
      </a>
    </div>

    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
      <h3 className="text-xl font-bold mb-3">
        AWS Machine Learning Foundations
      </h3>

      <p className="text-zinc-400 mb-5">
        AWS Academy • June 2026
      </p>

      <a
        href="/aws-ml-foundations.pdf"
        target="_blank"
        className="inline-block px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 transition"
      >
        View Certificate
      </a>
    </div>

  </div>
</section>
      {/* CONTACT */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
          <p>Email: singhshivam6417@gmail.com</p>
          <p>Phone: +91 9140878040</p>
          <p>Location: Greater Noida, Uttar Pradesh</p>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-zinc-500">
        © 2026 Shivam Singh. All Rights Reserved.
      </footer>

    </main>
  );
}
