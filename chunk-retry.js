// Enhanced webpack module loading fix
(function() {
  // Override webpack require function to handle module loading errors
  if (typeof __webpack_require__ !== 'undefined') {
    const originalRequire = __webpack_require__;
    
    __webpack_require__ = function(moduleId) {
      try {
        return originalRequire(moduleId);
      } catch (error) {
        console.warn('Module loading error, attempting recovery...', moduleId);
        
        // Force reload on critical module failures
        if (error.message && error.message.includes('call')) {
          setTimeout(() => {
            window.location.reload();
          }, 100);
          return {};
        }
        
        throw error;
      }
    };
    
    // Copy all properties from original require
    Object.keys(originalRequire).forEach(key => {
      __webpack_require__[key] = originalRequire[key];
    });
  }

  // Handle chunk loading failures
  if (typeof __webpack_require__ !== 'undefined' && __webpack_require__.f && __webpack_require__.f.j) {
    const originalChunkLoad = __webpack_require__.f.j;
    
    __webpack_require__.f.j = function(chunkId, promises) {
      return originalChunkLoad(chunkId, promises).catch(function(error) {
        console.warn('Chunk load failed, forcing reload...', chunkId);
        setTimeout(() => {
          window.location.reload();
        }, 500);
        return Promise.reject(error);
      });
    };
  }

  // Global error handler for unhandled module errors
  window.addEventListener('error', function(event) {
    if (event.error && event.error.message && 
        (event.error.message.includes('Cannot read properties of undefined') ||
         event.error.message.includes('call'))) {
      console.warn('Critical module error detected, reloading page...');
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }
  });
})();
