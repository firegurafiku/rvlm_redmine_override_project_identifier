//

function generateProjectIdentifier(identifier, maxlength) {
  var uuid = crypto.randomUUID()

  var num = 0;
  for (var i = 0; i < uuid.length; i++) {
    var char = uuid.charAt(i).toLowerCase();
    if ('0' <= char && char <= '9') {
      num *= 16;
      num += char.charCodeAt(0) - '0'.charCodeAt(0);
    } else if ('a' <= char && char <= 'f') {
      num *= 16;
      num += char.charCodeAt(0) - 'a'.charCodeAt(0) + 10;
    }
  }

  const randomIdentifierLength = 5;

  var result = '';
  for (var i = 0; i < randomIdentifierLength; i++) {
    result += String.fromCharCode('a'.charCodeAt(0) + (num % 26));
    num /= 26;
  }

  return result;
}

function autoFillProjectIdentifier() {
  var locked = ($('#project_identifier').val() != '');
  var maxlength = parseInt($('#project_identifier').attr('maxlength'));

  $('#project_name').keyup(function(){
    if(!locked) {
      $('#project_identifier').val(generateProjectIdentifier($('#project_name').val(), maxlength));
    }
  });

  $('#project_identifier').keyup(function(){
    locked = ($('#project_identifier').val() != '' && $('#project_identifier').val() != generateProjectIdentifier($('#project_name').val(), maxlength));
  });
}

$(document).ready(function(){
  autoFillProjectIdentifier();
});
