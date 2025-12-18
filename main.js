const em = new EntityManager();
const clickSystem = new ClickSystem(em);
const bindingSystem = new BindingSystem(em);
const appContainer = document.getElementById("app");

const welcomeScreen = new WelcomeScreen({
   parent: appContainer,
   entityManager: em,
   clickSystem: clickSystem,
   bindingSystem: bindingSystem,
});

welcomeScreen.onLoad();
