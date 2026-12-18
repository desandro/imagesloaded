QUnit.test( 'basics', function( assert ) {
  let elem = document.querySelector('#basics');
  let images = elem.querySelectorAll('img');
  let done = assert.async( 3 + images.length );

  let imgLoader = new imagesLoaded( elem, function( obj ) {
    assert.ok( true, 'callback function triggered' );
    assert.equal( imgLoader, obj, 'callback argument and instance match' );
    done();
  } );
  imgLoader.on( 'done', function() {
    assert.ok( true, 'done event triggered' );
    done();
  } );
  imgLoader.on( 'always', function() {
    assert.ok( true, 'always event triggered' );
    done();
  } );

  imgLoader.on( 'progress', function( loader, image ) {
    assert.ok( image.isLoaded, 'image is loaded' );
    done();
  } );

} );

QUnit.test( 'non-iterable array-like elements', function( assert ) {
  let img = document.querySelector('#mario-with-shell');
  let collection = { 0: img, length: 1 };
  let loader = new imagesLoaded( collection );
  assert.deepEqual( loader.elements, [ img ], 'converted collection to an array' );
  assert.equal( loader.images.length, 1, 'found one image' );
} );
