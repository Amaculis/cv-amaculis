# Artjoms Maculis

Software engineer, cybersecurity. MSc Cybersecurity and BSc, University of Latvia. Riga, Latvia.

[artjoms.maculis@gmail.com](mailto:artjoms.maculis@gmail.com) · [LinkedIn](https://www.linkedin.com/in/artjoms-maculis-65588a241/) · [GitHub](https://github.com/Amaculis)

My CV is a website: [amaculis.github.io/cv-amaculis](https://amaculis.github.io/cv-amaculis/). It opens on a desk at night with a lamp, a laptop, a few printed pages and a small homelab against the wall. Scroll down and the desk gives way to an ordinary page with the same content: projects, skills and contact. That page also prints to a PDF, and it is what you get in a browser without WebGL.

![The desk](docs/desk.png)

On the desk, click the laptop to open a small portfolio OS, or a folder or printed page to read about a project. Blow out the candle or switch off the lamp and someone will come to relight them.

## Selected work

**[AgentWarden](https://github.com/Amaculis/AgentWarden)** is a semantic firewall between an AI coding agent and your machine. It intercepts every action and decides allow, deny or ask from what the action means in the context of the task. Rules, a local Llama 3.1 8B judge and a larger model for hard cases keep 87.5% of decisions on the machine. 0 of 147 red-team attacks got through, at about 40 times lower cost than sending everything to the large model. Any error fails closed.

**[Fleet Planner](https://github.com/Amaculis/fleet-planner)** plans trips and assigns buses and drivers for a passenger bus company. Go, PostgreSQL, sqlc, templ and htmx. A Postgres exclusion constraint makes double-booking impossible, every mutation is audited, and sessions are server-side with CSRF protection and argon2id.

**[DID Offline Revocation](https://github.com/Amaculis/DID-offline-revocation-gossips-solution)** is my master's thesis research: how quickly does a revoked credential stop working when verifiers are often offline? A discrete-event simulator in Python (SimPy) compares PULL, PUSH, gossip and a hybrid where credential holders carry fresh revocation lists between verifiers, at up to 1,000,000 nodes.

**[Pharma Integrity Ledger](https://github.com/Amaculis/Blockchain-based-pharmaceutical-processing-integrity-verification-system)** is a tamper-proof audit trail for pharmaceutical manufacturing: sensitive data stays in each company's database and only hashes and timestamps go on-chain. A team project of four; I worked on the blockchain layer (Solidity contract, Hardhat in Docker, the link to the .NET API).

**[Food Delivery Optimizer](https://github.com/Amaculis/Food-Delivery-Optimizer)** routes delivery vehicles on real Latvian roads with Timefold Solver, GraphHopper and OpenStreetMap. A team project in Java and Spring Boot.

**[VRP with Simulated Annealing](https://github.com/Amaculis/1mpd_am21169)** is coursework: fuel-limited vehicle routing with a hand-written metaheuristic.

## Skills

Languages: Python, Go, Java, TypeScript, C#, Solidity, SQL.
Security: prompt-injection defence, fail-closed design, auth and sessions, GDPR-aware data models, SSI and DID.
Backend: PostgreSQL, Spring Boot, Node.js, REST and OpenAPI, Docker, Caddy.
AI and optimisation: local LLMs, LLM-as-judge, Timefold Solver, simulated annealing, discrete-event simulation.

## About this site

TypeScript, Three.js and Vite, published on GitHub Pages. The laptop, lamp, candle and homelab (with blinking LEDs and a dashboard that updates) are built in code and lit in real time. It needs WebGL for the desk.

To run it locally: `npm install`, then `npm run dev`. The content is in [`src/data.ts`](src/data.ts). Pushing to `main` deploys through `.github/workflows/deploy.yml` (Settings, Pages, Source: GitHub Actions).

Credits: wood texture (`oak_veneer_01`) and HDRI (`brown_photostudio_02`) from [Poly Haven](https://polyhaven.com), CC0. Hand model (`public/models/hand-right.glb`): the `generic-hand` profile from [webxr-input-profiles](https://github.com/immersive-web/webxr-input-profiles), MIT.
