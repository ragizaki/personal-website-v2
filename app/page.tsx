import { BlogPosts } from "app/components/posts";

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Zaki Machfj
      </h1>
      <p className="mb-4">
        {`I'm a product-focused and customer-facing builder at heart. I currently work at `}
        <a
          className="underline underline-offset-4 decoration-black/80 hover:decoration-black/50 transition-colors duration-200"
          href="https://www.stripe.com"
          target="__blank"
        >
          Stripe
        </a>
        {` as a Software Engineer on `}
        <a
          className="underline underline-offset-4 decoration-black/80 hover:decoration-black/50 transition-colors duration-200"
          href="https://stripe.com/en-ca/partners"
          target="__blank"
        >
          Ecosystem
        </a>
        .{` Previously built AI agents and backend systems at `}
        <a
          className="underline underline-offset-4 decoration-black/80 hover:decoration-black/50 transition-colors duration-200"
          href="https://www.optro.ai"
          target="__blank"
        >
          Optro
        </a>
        {` including the Optro Assistant and MCP server.`}
      </p>

      <p className="mb-4">
        {`I enjoy working on deeply complex technical problems, and
        reading about system designs and infrastructure at scale.`}
      </p>

      <p>
        {`I like to play soccer, snowboard, read, play `}
        <a
          className="underline underline-offset-4 decoration-black/80 hover:decoration-black/50 transition-colors duration-200"
          href="https://chess.com/members/zakixd"
          target="__blank"
        >
          chess
        </a>
        {` and write technical blog posts. Feel free to `}
        <a
          className="underline underline-offset-4 decoration-black/80 hover:decoration-black/50 transition-colors duration-200"
          href="mailto:zakimachfj@gmail.com"
          target="__blank"
        >
          reach out
        </a>
        {` if interested, or to leave any feedback on the readings below.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  );
}
