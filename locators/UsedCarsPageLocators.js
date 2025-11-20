export const UsedCarsPageLocators = {
  usedCarsNavLink: '//span[@class="c-p"]',
  usedCarsSubNavLink: 'a[data-track-label="nav-used-car"]',
  cityDropdownTitle: (cityName) => `title=${cityName}`,
  popularModelList: 'ul[class="zw-sr-secLev usedCarMakeModelList popularModels ml-20 mt-10"]',
  scrollLocatorXPath: '//div[@class="zw-sr-shortWrap pt-15"]/div[@class="gsc_thin_scroll"]',
  usedCarsHeaderXPath: '//h1[@id="usedcarttlID"]',
};