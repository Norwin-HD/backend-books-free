import { ComponentLoader } from 'adminjs';

const componentLoader = new ComponentLoader();

const Components = {
  MyInput: componentLoader.add('dashboard', './dashboard'),
};

export { componentLoader, Components };
