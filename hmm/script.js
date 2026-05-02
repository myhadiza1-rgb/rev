window.addEventListener('load', function() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
});

const symbolStories = {
    flag: {
        title: "The Story of Our National Flag",
        content: `<p>Our national flag was designed through a meticulous process involving the nation's founding fathers and respected designers. The vibrant colors were chosen to represent our nation's journey—from the bloodshed of revolution to the hope of a peaceful future.</p>
        <p><strong>The Designer:</strong> The flag was conceptualized by a committee led by our founding fathers, with artistic input from renowned graphic designers who studied heraldry and vexillology (the study of flags).</p>
        <p><strong>The Meaning:</strong> Each color tells a story—our national colors symbolize the courage of our ancestors, the fertility of our land, and the peace we strive to maintain. The emblem at the center represents our sovereignty and unity.</p>
        <p>Today, the flag flies over government buildings, schools, and homes, reminding every citizen of the price of our freedom and the unity that binds us together as one nation.</p>`
    },
    anthem: {
        title: "The Story of Our National Anthem",
        content: `<p>Our national anthem was composed during a time of national awakening, when our people sought a musical identity that would unite them in word and spirit.</p>
        <p><strong>The Composer:</strong> The music was composed by a celebrated musician who drew inspiration from traditional folk melodies and the rhythmic poetry of our ancestors. The lyrics were penned by a poet who captured the aspirations of our people in verses that stir the soul.</p>
        <p><strong>The Creation:</strong> Written in the midst of our struggle for independence, the anthem became a rallying cry for freedom fighters. Its powerful verses spoke of hope, resilience, and the unwavering spirit of our people.</p>
        <p>Today, the anthem is sung in schools, at official ceremonies, and during national celebrations, binding generations together in shared pride and purpose.</p>`
    },
    coat: {
        title: "The Story of Our Coat of Arms",
        content: `<p>Our Coat of Arms is the official seal that represents the authority and identity of our nation. It appears on passports, currency, government documents, and diplomatic seals.</p>
        <p><strong>The Designer:</strong> The Coat of Arms was designed by a team of heraldry experts and artists who carefully selected symbols representing our nation's values, geography, and history.</p>
        <p><strong>The Elements:</strong> Each element carries deep meaning—the shield represents our defense, the animals symbolize our strength and wisdom, the crops represent our fertile land and agricultural heritage, and the motto encodes our founding principles.</p>
        <p>The intricate design took months to perfect, with every detail carefully considered to ensure our Coat of Arms accurately tells the story of our people and our aspirations.</p>`
    },
    monument: {
        title: "The Story of Our National Monuments",
        content: `<p>Our national monuments stand as timeless testaments to the sacrifices of our ancestors and the achievements of our people. They are the physical embodiment of our history, serving as gathering places for commemoration and celebration.</p>
        <p><strong>The Architects:</strong> Each monument was designed by visionary architects who sought to capture the spirit of our nation in stone and metal. Their designs incorporated traditional motifs and modern aesthetics.</p>
        <p><strong>The Significance:</strong> From independence monuments to memorials honoring our heroes, these structures remind us of where we came from and where we are going. They serve as gathering places during national celebrations and moments of remembrance.</p>
        <p>Every monument tells a story—of struggle, of victory, and of the enduring spirit that makes our nation unique. They are not just structures, but living symbols of our collective memory.</p>`
    }
};

function openStoryModal(symbol) {
    const modal = document.getElementById('storyModal');
    const modalBody = document.getElementById('modalBody');
    const story = symbolStories[symbol];
    if (story && modal && modalBody) {
        modalBody.innerHTML = `<h2>${story.title}</h2>${story.content}`;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeStoryModal() {
    const modal = document.getElementById('storyModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('click', function(e) {
    const modal = document.getElementById('storyModal');
    if (modal && e.target === modal) {
        closeStoryModal();
    }
});