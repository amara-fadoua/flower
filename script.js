const surpriseMessages = [
    "🌷 كل يوم يمر يقربك من الشفاء التام، صبرك جميل مثلك.",
    "✨ نحن معكِ بقلوبنا، وندعو لك بالعافية كل يوم.",
    "🦋 مثل الفراشة، ستخرجين من هذه المرحلة أقوى وأجمل.",
    "💐 ابتسامتك تستاهل الدنيا كلها، عودي لنا قوية يا زهرة."
];

let messageIndex = 0;
const surpriseEl = document.getElementById("surprise");

function showMessage() {
    surpriseEl.classList.remove("show");
    void surpriseEl.offsetWidth;

    surpriseEl.textContent = surpriseMessages[messageIndex % surpriseMessages.length];
    surpriseEl.classList.add("show");

    messageIndex++;
}