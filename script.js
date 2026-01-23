document.addEventListener('DOMContentLoaded', function() {

    var highestZ = 1;
    var music = document.getElementById("background-music");
    var musicStarted = false;

    // --- Hearts effect ---
    function spawnHearts() {
        var heart = document.createElement('div');
        heart.textContent = '💖';
        heart.className = 'heart-particle';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.fontSize = (15 + Math.random() * 25) + 'px';
        heart.style.animationDuration = (2 + Math.random() * 3) + 's';
        document.body.appendChild(heart);
        setTimeout(function() { heart.remove(); }, 4000);
    }

    setInterval(spawnHearts, 300);

    // --- Final message ---
    function showFinalMessage() {
        var msg = document.getElementById("final-message");
        if (msg) {
            msg.style.opacity = 1;
            msg.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    }

    setTimeout(showFinalMessage, 25 * 1000);

    // --- Dragging papers ---
    function Paper(paper) {
        this.holdingPaper = false;
        this.prevMouseX = 0;
        this.prevMouseY = 0;
        this.currentPaperX = 0;
        this.currentPaperY = 0;

        var self = this;

        function startDrag(x, y) {
            self.holdingPaper = true;
            paper.style.zIndex = highestZ++;
            self.prevMouseX = x;
            self.prevMouseY = y;

            // 🎵 start music on first interaction
            if (!musicStarted) {
                music.play().catch(function(){});
                musicStarted = true;
            }
        }

        function move(x, y) {
            var dx = x - self.prevMouseX;
            var dy = y - self.prevMouseY;

            self.currentPaperX += dx;
            self.currentPaperY += dy;

            // ✅ ROTATION REMOVED HERE
            paper.style.transform =
                'translate(' + self.currentPaperX + 'px,' + self.currentPaperY + 'px)';

            self.prevMouseX = x;
            self.prevMouseY = y;
        }

        paper.addEventListener('mousedown', function(e) {
            startDrag(e.clientX, e.clientY);
        });

        paper.addEventListener('touchstart', function(e) {
            var t = e.touches[0];
            startDrag(t.clientX, t.clientY);
        });

        document.addEventListener('mousemove', function(e) {
            if (!self.holdingPaper) return;
            move(e.clientX, e.clientY);
        });

        document.addEventListener('touchmove', function(e) {
            if (!self.holdingPaper) return;
            var t = e.touches[0];
            move(t.clientX, t.clientY);
        });

        window.addEventListener('mouseup', function() {
            self.holdingPaper = false;
        });

        window.addEventListener('touchend', function() {
            self.holdingPaper = false;
        });
    }

    var papers = document.querySelectorAll('.paper');
    for (var i = 0; i < papers.length; i++) {
        new Paper(papers[i]);
    }

});
