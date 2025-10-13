import XCTest
import SwiftTreeSitter
import TreeSitterMojoTemplate

final class TreeSitterMojoTemplateTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_mojo_template())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading mojo-template grammar")
    }
}
