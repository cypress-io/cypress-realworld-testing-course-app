const DESKTOP_MIN_WIDTH = 768
const WIDTHS = [375, 767, 768, 1000, 1023, 1024, 1280]

// Both headers stay in the DOM, and each has an "Open menu" button.
const visibleMenuButtons = () =>
  cy.get("button").filter(':contains("Open menu")').filter(":visible")

describe("Navigation", () => {
  WIDTHS.forEach((viewportWidth) => {
    const isDesktop = viewportWidth >= DESKTOP_MIN_WIDTH

    it(
      `shows only the ${
        isDesktop ? "desktop" : "mobile"
      } navigation at ${viewportWidth}px`,
      { viewportWidth },
      () => {
        cy.visit("/")

        if (isDesktop) {
          cy.getByData("courses-dropdown").should("be.visible")
          visibleMenuButtons().should("have.length", 0)
        } else {
          cy.getByData("courses-dropdown").should("not.be.visible")
          visibleMenuButtons().should("have.length", 1)
        }
      }
    )
  })
})
