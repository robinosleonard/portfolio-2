
(function() {
    var l1 = ["&nbsp I &nbsp"],
    i = 0; 
    setInterval(function() {
        $ ('#l1').fadeOut(function() { 
            $ (this).html(l1[i= (i + 1) % l1.length]).fadeIn();
        }); 
    }, 4000);
})();

(function() {
    var l2 = ["&nbsp am &nbsp"],
    i = 0; 
    setInterval(function() {
        $ ('#l2').fadeOut(function() { 
            $ (this).html(l2[i= (i + 1) % l2.length]).fadeIn();
        }); 
    }, 4000);
})();

(function() {
    var l3 = [
        "&nbsp a &nbsp",
        "&nbsp a &nbsp",
        "&nbsp a &nbsp",
        "&nbsp an &nbsp",
        "&nbsp a &nbsp",
        "&nbsp a &nbsp"],
    i = 0; 
    setInterval(function() {
        $ ('#l3').fadeOut(function() { 
            $ (this).html(l3[i= (i + 1) % l3.length]).fadeIn();
        }); 
    }, 4000);
})();

(function() {
    var l4 = [
        "&nbsp Computer &nbsp",
        "&nbsp Graphic &nbsp", 
        "&nbsp Graphic &nbsp",
        "&nbsp Artist. &nbsp", 
        "&nbsp Web &nbsp", 
        "&nbsp Programmer. &nbsp"],
    i = 0;
    setInterval(function() {
        $('#l4').fadeOut(function() {
            $(this).html(l4[i = (i + 1) % l4.length]).fadeIn();
        });
    }, 4000);
})();

(function() {
    var l5 = [
        "&nbsp Engineer. &nbsp", 
        "&nbsp Designer. &nbsp", 
        "&nbsp Artist. &nbsp",
        "",
        "&nbsp Developer. &nbsp", 
        ""],
    i = 0;
    setInterval(function() {
        $('#l5').fadeOut(function() {
            $(this).html(l5[i = (i + 1) % l5.length]).fadeIn();
        });
    }, 4000);
})();