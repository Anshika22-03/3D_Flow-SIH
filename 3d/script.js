document.addEventListener('DOMContentLoaded', () => {
    const nodes = document.querySelectorAll('.node');
    const arrows = document.querySelectorAll('.arrow');
    const resetButton = document.getElementById('resetButton');

    const flow = {
        'patient': [
            { nextNode: 'ivr', arrow: 'arrow-patient-ivr' },
            { nextNode: 'asha-kendra', arrow: 'arrow-patient-asha' },
            { nextNode: 'internet-user', arrow: 'arrow-patient-user' }
        ],
        'ivr': [{ nextNode: 'staff', arrow: 'arrow-ivr-staff' }],
        'staff': [
            { nextNode: 'info', arrow: 'arrow-staff-info' },
            { nextNode: 'asha-kendra', arrow: 'arrow-staff-asha' }
        ],
        'info': [{ nextNode: 'consultant', arrow: 'arrow-info-consultant' }],
        
        'asha-kendra': [{ nextNode: 'check-symptom', arrow: 'arrow-asha-symptom' }],
        
        'check-symptom': [
            { nextNode: 'symptom-appointment', arrow: 'arrow-symptom-appointment' },
            { nextNode: 'pharmacy-asha', arrow: 'arrow-symptom-pharmacy' }
        ],
        'symptom-appointment': [
            { nextNode: 'video-consult-asha', arrow: 'arrow-appointment-video' },
            { nextNode: 'offline-visit', arrow: 'arrow-appointment-offline' }
        ],
        
        'offline-visit': [
            { nextNode: 'ai-video', arrow: 'arrow-offline-video' }
        ],
        
        'internet-user': [{ nextNode: 'registration', arrow: 'arrow-internet-user-reg' }],
        'registration': [{ nextNode: 'ai-checker', arrow: 'arrow-reg-ai' }],
        'ai-checker': [
            { nextNode: 'ai-pharmacy', arrow: 'arrow-ai-pharmacy' },
            { nextNode: 'ai-appointment', arrow: 'arrow-ai-appointment' }
        ],
        'ai-appointment': [
             // Updated to point directly to video consultation
            { nextNode: 'ai-video', arrow: 'arrow-appointment-video-direct' },
            { nextNode: 'offline-visit', arrow: 'arrow-ai-offline' }
        ],
        // 'online' entry removed
        'ai-video': [{ nextNode: 'offline-visit', arrow: 'arrow-video-offline' }]
    };

    function resetState() {
        nodes.forEach(node => {
            node.classList.remove('active', 'visited');
            if (!node.classList.contains('start-node')) {
                 node.style.pointerEvents = 'none';
            } else {
                 node.classList.add('active');
                 node.style.pointerEvents = 'auto';
            }
        });
        arrows.forEach(arrow => {
            arrow.classList.remove('active', 'visited');
        });
    }

    function handleNodeClick(e) {
        const clickedNode = e.currentTarget;

        if (!clickedNode.classList.contains('active')) return;

        document.querySelectorAll('.active').forEach(el => el.classList.remove('active'));

        clickedNode.classList.add('visited');
        clickedNode.style.pointerEvents = 'none';
        
        const nodeId = clickedNode.id;
        const nextSteps = flow[nodeId];

        if (nextSteps) {
            nextSteps.forEach(step => {
                const nextNodeElement = document.getElementById(step.nextNode);
                const arrowElement = document.getElementById(step.arrow);

                if (nextNodeElement) {
                    nextNodeElement.classList.add('active');
                    nextNodeElement.style.pointerEvents = 'auto';
                }
                if (arrowElement) {
                    arrowElement.classList.add('visited');
                }
            });
        }
    }

    nodes.forEach(node => node.addEventListener('click', handleNodeClick));
    resetButton.addEventListener('click', resetState);
    
    resetState();
});