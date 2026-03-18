import XCTest
import SwiftTreeSitter
import TreeSitterCyberChef

final class TreeSitterCyberChefTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_cyberchef())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading CyberChef recipe grammar")
    }
}
