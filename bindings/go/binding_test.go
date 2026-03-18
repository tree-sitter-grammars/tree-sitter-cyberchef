package tree_sitter_cyberchef_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_cyberchef "github.com/tree-sitter-grammars/tree-sitter-cyberchef/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_cyberchef.Language())
	if language == nil {
		t.Errorf("Error loading CyberChef recipe grammar")
	}
}
