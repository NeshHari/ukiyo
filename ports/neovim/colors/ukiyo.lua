-- Night or day, as 'background' says. Made by ./build from palette.toml
require("ukiyo").load(vim.o.background == "light" and "day" or "night")
vim.g.colors_name = "ukiyo"
