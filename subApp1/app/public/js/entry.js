const render = ($) => {
  $('#subApp1').html('Hello, render with jQuery');
  return Promise.resolve();
};

((global) => {
  global['subApp1'] = {
    bootstrap: () => {
      console.log('subApp1 bootstrap');
      return Promise.resolve();
    },
    mount: () => {
      console.log('subApp1 mount');
      return render($);
    },
    unmount: () => {
      console.log('subApp1 unmount');
      return Promise.resolve();
    },
  };
})(window);