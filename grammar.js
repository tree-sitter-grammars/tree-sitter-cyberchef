/**
 * @file CyberChef recipe grammar for tree-sitter
 * @author ObserverOfTime <chronobserver@disroot.org>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "cyberchef",

  rules: {
    recipe: $ => repeat(
      choice($.operation, /\r?\n/)
    ),

    operation: $ => seq(
      $.name,
      "(",
      optional($.arguments),
      choice(
        optional($._disabled),
        optional($._breakpoint),
        seq($._disabled, $._breakpoint)
      ),
      ")",
      /\r?\n/
    ),

    name: _ => /[A-Za-z0-9_/]+/,

    string: _ => token(
      seq(
        "'",
        /([^']|\\')*/,
        "'"
      )
    ),

    number: _ => token(
      seq(
        optional("-"),
        /\d+/,
        optional(/\.\d+/)
      )
    ),

    boolean: _ => token(
      choice("true", "false")
    ),

    object: $ => seq(
      "{",
      seq(
        $._pair,
        repeat(seq(",", $._pair))
      ),
      "}"
    ),

    arguments: $ => seq(
      $._argument,
      repeat(seq(",", $._argument))
    ),

    _argument: $ => choice(
      $.string,
      $.number,
      $.boolean,
      $.object
    ),

    _pair: $ => seq(
      field("key", $.string),
      ":",
      field("value", $._argument),
    ),

    _disabled: _ => field("disabled", "/disabled"),

    _breakpoint: _ => field("breakpoint", "/breakpoint")
  }
});
