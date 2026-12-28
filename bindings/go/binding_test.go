package tree_sitter_mojo_template_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_mojo_template "github.com/mrsdizzie/tree-sitter-mojo-template/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_mojo_template.Language())
	if language == nil {
		t.Errorf("Error loading mojo-template grammar")
	}
}
