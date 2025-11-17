$(document).ready(function () {

    let words = [
        { eng: "freedom", ua: "свобода" },
        { eng: "liberty", ua: "воля" },
        { eng: "flag", ua: "прапор" },
        { eng: "eagle", ua: "орел" },
        { eng: "burger", ua: "бургер" },
        { eng: "independence", ua: "незалежність" },
        { eng: "dream", ua: "мрія" },
        { eng: "nation", ua: "нація" },
        { eng: "democracy", ua: "демократія" },
        { eng: "justice", ua: "справедливість" }
    ];

    words = words.sort(() => Math.random() - 0.5);

    let index = 0;
    let correct = 0;
    let wrong = 0;

    $("#total").text(words.length);
    $("#card").text(words[index].eng);

    $("#card").click(function () {
        let userAnswer = $("#answer").val().trim().toLowerCase();
        let correctAnswer = words[index].ua;

        if (userAnswer === "") {
            alert("Введіть переклад!");
            return;
        }

        if (userAnswer === correctAnswer) {
            correct++;
            $("#correct").text(correct);
        } else {
            wrong++;
            $("#wrong").text(wrong);
        }

        index++;

        if (index >= words.length) {
            let percent = (correct / words.length) * 100;
            let levelText = "";

            if (percent >= 90) levelText = "🇺You're 100% American!";
            else if (percent >= 70) levelText = "You could get a US Visa!";
            else if (percent >= 50) levelText = "You're half-American!";
            else levelText = "Sorry, але ти ще не американець";

            $("#level").text(levelText);
            $("#modal").fadeIn();
            return;
        }

        $("#card").text(words[index].eng);
        $("#step").text(index + 1);
        $("#answer").val("");
    });

    $("#closeModal").click(function () {
        $("#modal").fadeOut();
    });

});
