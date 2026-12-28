module.exports = grammar({
  name: "mojo_template",
  extras: ($) => [],
  rules: {
    template: ($) =>
      repeat(
        choice(
          $.shorthand_comment,
          $.shorthand_perl_expression_escaped,
          $.shorthand_perl_expression,
          $.shorthand_perl_code,
          $.bracketed_comment,
          $.bracketed_perl_expression_escaped,
          $.bracketed_perl_expression,
          $.bracketed_perl_code,
          $.content,
          $._newline,
        ),
      ),
    _newline: ($) => /\n/,
    bracketed_perl_code: ($) =>
      seq(token("<%"), optional($.perl_code), choice(token("%>"), token("=%>"))),
    bracketed_perl_expression: ($) =>
      seq(token("<%="), optional($.perl_code), choice(token("%>"), token("=%>"))),
    bracketed_perl_expression_escaped: ($) =>
      seq(token("<%=="), optional($.perl_code), choice(token("%>"), token("=%>"))),
    bracketed_comment: ($) =>
      seq(token("<%#"), optional(alias($.perl_code, $.comment)), token("%>")),
    shorthand_perl_code: ($) => seq(token("%"), $.short_perl_code),
    shorthand_perl_expression: ($) => seq(token("%="), $.short_perl_code),
    shorthand_perl_expression_escaped: ($) => seq(token("%=="), $.short_perl_code),
    shorthand_comment: ($) => seq(token("%#"), alias($.short_perl_code, $.comment)),
    perl_code: ($) =>
      repeat1(
        choice(
          /[^%]+/, // Any non-% characters (including newlines)
          /%/, // Single %
        ),
      ),
    short_perl_code: ($) => /[^\n]+\n?/,
    content: ($) => /(?:[^<%]+|<[^%])+/,
  },
});
