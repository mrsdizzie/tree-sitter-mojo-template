tree-sitter-mojo-template
===========================

Tree sitter grammar for [Mojo::Template](https://docs.mojolicious.org/Mojo/Template)

<img width="1165" height="868" alt="screenshot" src="https://github.com/user-attachments/assets/d32e9c07-2ee3-4803-86e9-f3b21ccec237" />

## Notes

Designed to work by injecting existing HTML and perl tree-sitter grammars where necessary

## Neovim

Via [nvim-treesitter](https://github.com/nvim-treesitter/nvim-treesitter/tree/main)

```lua
vim.filetype.add({
	extension = {
		["html.ep"] = "mojo-template",
	},
})
vim.treesitter.language.register("mojo_template", "mojo-template")
vim.api.nvim_create_autocmd("User", {
	pattern = "TSUpdate",
	callback = function()
		require("nvim-treesitter.parsers").mojo_template = {
			install_info = {
				url = "https://github.com/mrsdizzie/tree-sitter-mojo-template",
				queries = "queries/",
			},
		}
	end,
})
```


