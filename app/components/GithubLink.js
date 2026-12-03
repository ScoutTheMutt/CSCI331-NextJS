// No state or browser APIs, so this stays a Server Component.
export default function GithubLink() {
  return (
    <p>
      For my final project I want to cover <strong>[your web topic]</strong>. I'd like
      the project to showcase <strong>[how you want to show it off]</strong>. The code
      for this assignment is on{" "}
      <a href="https://github.com/ScoutTheMutt/CSCI331-NextJS/<you>/<repo>" target="_blank" rel="noreferrer">
        my GitHub repo
      </a>
      .
    </p>
  );
}