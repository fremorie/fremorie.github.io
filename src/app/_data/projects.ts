export type Project = {
    title: string;
    description: string;
    year: string;
    href: string;
    source: string;
    image: { src: string; alt: string };
};

export const projects: Project[] = [
    {
        title: "Terrarium",
        description: "A low-poly spring scene modeled in Blender and enclosed in a glass bottle; a stencil-buffer lens reveals it in winter.",
        year: "2026",
        href: "https://fremorie.github.io/terrarium/",
        source: "https://github.com/fremorie/terrarium",
        image: {
            src: "/projects/terrarium.webp",
            alt: "A glass bottle holding a small snowy island under a bubble.",
        },
    },
    {
        title: "Costume for Marcelino",
        description: "A 3D game: solve yarn puzzles to knit a cat's Halloween costume.",
        year: "2026",
        href: "https://dariaborisiak.com/halloween/",
        source: "https://github.com/fremorie/halloween",
        image: {
            src: "/projects/costume-for-marcelino/bat-wings.webp",
            alt: "Marcelino, a black cat in a witch hat, cape and bat wings, on a glowing yellow path through a colourful autumn garden.",
        },
    },
    {
        title: "Monsters",
        description: "Three little monsters whose eyes follow your cursor and react to light.",
        year: "2026",
        href: "https://dariaborisiak.com/monsters/",
        source: "https://github.com/fremorie/monsters",
        image: {
            src: "/projects/monsters.webp",
            alt: "Three soft black monsters with glossy, realistic eyes on a warm beige floor.",
        },
    },
    {
        title: "Sunday ride",
        description: "A procedural bicycle ride through an endless landscape.",
        year: "2026",
        href: "https://fremorie.github.io/wind/",
        source: "https://github.com/fremorie/wind",
        image: {
            src: "/projects/wind.webp",
            alt: "A bicycle resting in tall grass beside a river, wind turbines on the horizon.",
        },
    },
];

export type Shot = {
    src: string;
    alt: string;
    /** CSS grid-area on the project's mosaic: row start / column start / row end / column end. */
    area: string;
    /** object-position, for crops that would otherwise cut off the subject. */
    position?: string;
    /** The image's own aspect ratio, to show it uncropped: it then sets the mosaic's height, instead of `rows`. */
    ratio?: string;
};

export type ProjectRow = Pick<Project, "title" | "year" | "href" | "source"> & {
    /** A few sentences. Links are written as [text](url). */
    about: string;
    /** The most important libraries and tools, checked against what the repository really imports. */
    stack: string[];
    /** Width of the mosaic in columns, 12 by default. More columns allow finer proportions. */
    columns?: number;
    /** Height of the mosaic in rows. A row is about as tall as a column is wide. */
    rows: number;
    shots: Shot[];
};

const [terrarium, costume, monsters, ride] = projects;

// The /projects page, in display order. On phones the first shot goes full width, so put the strongest one first.
export const allProjects: ProjectRow[] = [
    {
        ...costume,
        about: "Marcelino is a cat, and like any respectable cat, he needs a Halloween costume. In this small 3D browser game you walk him around an autumn garden and solve an Eulerian path puzzle at each pedestal, tracing every strand of yarn between the balls exactly once. Each solved puzzle knits another piece of his costume and paints colour into the grey world around him. Modeled in Blender, textured in GIMP, with a Kuwahara filter for the painterly look.",
        stack: ["Three.js", "React Three Fiber", "Drei", "Rapier", "Postprocessing", "Custom Shader Material", "GLSL", "GSAP", "Howler", "Next.js", "TypeScript", "Blender"],
        rows: 9,
        shots: [
            {
                src: "/projects/costume-for-marcelino/grey-marcelino.webp",
                alt: "Marcelino without a costume, standing in a garden still drawn in shades of grey.",
                area: "5 / 1 / 10 / 9",
                position: "50% 60%",
            },
            {
                src: "/projects/costume-for-marcelino/bat-wings.webp",
                alt: "Marcelino, a black cat in a witch hat, cape and bat wings, on a glowing yellow path through a colourful autumn garden.",
                area: "1 / 1 / 5 / 6",
            },
            {
                src: "/projects/costume-for-marcelino/yarn-puzzle.webp",
                alt: "A puzzle on a stone pedestal: coloured balls of yarn joined by knitted strands, in a grey garden.",
                area: "1 / 6 / 5 / 13",
            },
            {
                src: "/projects/costume-for-marcelino/witch-hat.webp",
                alt: "Marcelino in a witch hat, with paint spreading across the ground from a yellow path.",
                area: "5 / 9 / 8 / 13",
                position: "60% 50%",
            },
            {
                src: "/projects/costume-for-marcelino/painted-path.webp",
                alt: "Marcelino seen from above, flying over a garden half painted and half still blank.",
                area: "8 / 9 / 10 / 13",
                position: "50% 45%",
            },
        ],
    },
    {
        ...ride,
        about: "An endless bike ride across a procedurally generated landscape of grass, trees, a lake, a river and a wind farm. The world is infinite by recycling: a fixed grid of terrain chunks follows the rider, and any chunk that falls too far behind wraps around to the front. Terrain height is simplex noise plus a carved road and a lake basin, computed on the GPU to displace the vertices and again on the CPU so the bike and the turbines sit on the ground. There is no physics engine; the bike follows a kinematic bicycle model.",
        stack: ["Three.js", "React Three Fiber", "Drei", "Custom Shader Material", "GLSL", "TypeScript", "Blender"],
        rows: 6,
        shots: [
            {
                src: "/projects/sunday-ride/lake.webp",
                alt: "A bicycle in tall grass on the shore of a pale blue lake, with trees and wind turbines beyond.",
                area: "1 / 5 / 7 / 13",
                ratio: "1800 / 1160",
            },
            {
                src: "/projects/sunday-ride/road.webp",
                alt: "A bicycle seen from behind on a dirt road, between a river and tall grass, with wind turbines ahead.",
                area: "1 / 1 / 4 / 5",
            },
            {
                src: "/projects/sunday-ride/tall-grass.webp",
                alt: "A bicycle almost hidden in a rolling field of tall green grass.",
                area: "4 / 1 / 7 / 5",
            },
        ],
    },
    {
        ...terrarium,
        about: "A low-poly spring scene modeled in Blender and enclosed in a glass bottle, with a lens that shows the same little world in the other season. It was created for the [Three.js Journey Stylized Nature challenge](https://threejs-journey.com/challenges/024-stylized-nature). The lens is a stencil mask that decides which season each part of the scene belongs to. Each season has its own river shader: in spring the water ripples and the butterflies' shadows wobble across it, and in winter it freezes over, with Voronoi cracks, frost and trapped air bubbles.",
        stack: ["Three.js", "React Three Fiber", "Drei", "Postprocessing", "GLSL", "GSAP", "Blender"],
        rows: 6,
        shots: [
            {
                src: "/projects/terrarium/close-up.webp",
                alt: "A close-up inside the bottle: through a golden lens the snowy island turns green, with a river and a small wooden boat.",
                area: "1 / 1 / 7 / 9",
            },
            {
                src: "/projects/terrarium/winter-lens.webp",
                alt: "The glass bottle holding a green spring island, with a frosted lens showing a snowman in winter.",
                area: "1 / 9 / 4 / 13",
            },
            {
                src: "/projects/terrarium/spring-lens.webp",
                alt: "The whole bottle from further away, a snowy island inside it with a golden lens showing spring.",
                area: "4 / 9 / 7 / 13",
            },
        ],
    },
    {
        ...monsters,
        about: "Three little monsters whose eyes follow your cursor and react to light. Each eye is a concave sphere with an eye shader, under a second sphere of MeshTransmissionMaterial. The closer an eye's direction lines up with the light, the smaller its pupil, eased over about a second so it never snaps. A single brightness slider drives the ambient light, the directional light, the environment map and the pupils, so in total darkness they almost fill the iris. Inspired by [a video by Inigo Quilez](https://www.youtube.com/watch?v=emjuqqyq_qc).",
        stack: ["Three.js", "React Three Fiber", "Drei", "Custom Shader Material", "GLSL", "GSAP", "TypeScript", "Blender"],
        columns: 24,
        rows: 3,
        shots: [
            {
                src: "/projects/monsters/daylight.webp",
                alt: "Three soft black monsters with glossy eyes on a warm beige floor.",
                area: "1 / 1 / 4 / 20",
                ratio: "1800 / 1257",
            },
            {
                src: "/projects/monsters/individual-monsters/cat-ears.webp",
                alt: "A close-up of the monster with cat ears and sleepy green eyes.",
                area: "1 / 20 / 2 / 25",
                position: "50% 55%",
            },
            {
                src: "/projects/monsters/individual-monsters/one-eye.webp",
                alt: "A close-up of the round monster with a single pale eye and short legs.",
                area: "2 / 20 / 3 / 25",
                position: "50% 55%",
            },
            {
                src: "/projects/monsters/individual-monsters/spikes.webp",
                alt: "A close-up of the spiky monster with two wide orange eyes.",
                area: "3 / 20 / 4 / 25",
                position: "50% 65%",
            },
        ],
    },
    {
        title: "Shader sketchbook",
        year: "2026",
        href: "https://dariaborisiak.com/shaders/",
        source: "https://github.com/fremorie/shaders",
        about: "A personal playground of GLSL shaders and 3D scenes. Each experiment is its own page, from the basics (gradients, stripes, signed distance functions, transformation matrices) to larger pieces on grass, spirals and the stencil buffer, plus models and full scenes. Terrarium began here before moving to a repository of its own.",
        stack: ["Three.js", "React Three Fiber", "Drei", "Custom Shader Material", "GLSL", "GSAP", "Blender"],
        rows: 7,
        shots: [
            {
                src: "/projects/shaders/wavy-spiral.webp",
                alt: "A turquoise, violet and black spiral with wavy bands.",
                area: "1 / 1 / 5 / 6",
            },
            {
                src: "/projects/shaders/eye.webp",
                alt: "A detailed blue-green iris with a large black pupil and a soft highlight.",
                area: "1 / 6 / 4 / 10",
            },
            {
                src: "/projects/shaders/lit-sphere.webp",
                alt: "A white sphere lit from one side, fading into a black background.",
                area: "1 / 10 / 4 / 13",
                position: "52% 50%",
            },
            {
                src: "/projects/shaders/ribbed-blob.webp",
                alt: "A dark purple, ribbed blob on a black background.",
                area: "4 / 6 / 8 / 13",
            },
            {
                src: "/projects/shaders/stencil-ring.webp",
                alt: "A golden ring in front of a lilac cube, revealing a pale green knot inside the cube.",
                area: "5 / 1 / 8 / 6",
                position: "30% 45%",
            },
        ],
    },
    {
        title: "Cells need food",
        year: "2023",
        href: "https://fremorie.github.io/bacteria/",
        source: "https://github.com/fremorie/bacteria",
        about: "A gamified bioreactor simulation based on a real bacterial growth model, created for the [Long Night of Science in Berlin](https://www.langenachtderwissenschaften.de). You play the optimization algorithm: grow as many bacteria as you can in 30 seconds, which stand in for three hours of real time. Bacteria need glucose, so you feed them, but eating burns through the oxygen in the medium. Without oxygen they turn glucose into acetate, which slows their growth, so overfeeding backfires. Robotic labs solve the same problem with algorithms that work out when and how much to feed.",
        stack: ["React", "TypeScript", "Material UI", "styled-components", "Webpack"],
        rows: 8,
        shots: [
            {
                src: "/projects/cells-need-food/before-start.webp",
                alt: "The game before it starts: a vessel of blue medium with bacteria in it, panels of readings on both sides, and start and reset buttons.",
                area: "1 / 1 / 9 / 13",
            },
        ],
    },
];
