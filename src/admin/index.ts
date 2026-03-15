import { ComponentLoader } from 'adminjs';

const componentLoader = new ComponentLoader();

const Components = {
  Dashboard: componentLoader.add('dashboard', './dashboard'),
};

export { componentLoader, Components };
