function GitHubStats() {
  return (
    <section id="github" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-5">
          GitHub <span className="text-cyan-400">Statistics</span>
        </h2>

        <p className="text-center text-gray-400 mb-14">
          My GitHub activity, contributions and programming statistics.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">

          <img
            src="https://github-readme-stats.vercel.app/api?username=Ammar-hassan-dev&show_icons=true&theme=tokyonight&hide_border=true"
            alt="GitHub Stats"
            className="w-full rounded-2xl"
          />

          <img
            src="https://github-readme-stats.vercel.app/api/top-langs/?username=Ammar-hassan-dev&layout=compact&theme=tokyonight&hide_border=true"
            alt="Top Languages"
            className="w-full rounded-2xl"
          />

        </div>

        <div className="mt-10">

          <img
            src="https://streak-stats.demolab.com?user=Ammar-hassan-dev&theme=tokyonight&hide_border=true"
            alt="GitHub Streak"
            className="w-full rounded-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default GitHubStats;