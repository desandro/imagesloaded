QUnit.test( 'single element', function( assert ) {
  let elem = document.querySelector('#mario-with-shell');
  let done = assert.async();
  imagesLoaded( elem ).on( 'done', function( obj ) {
    assert.ok( true, 'single element worked' );
    assert.ok( obj.images, 'argument has images' );
    assert.equal( obj.images.length, 1, 'images.length = 1' );
    done();
  } );
} );

QUnit.test( 'detached image', function( assert ) {
  let done = assert.async();
  let img = new Image();
  img.src = 'img/blue-shell.jpg';

  let loaded = imagesLoaded( img );
  loaded.on( 'progress', function( instance, image, elem ) {
    assert.strictEqual( elem, img, 'progress reports the detached image' );
    assert.ok( image.isLoaded, 'the image loaded successfully' );
  } );
  loaded.on( 'always', function( instance ) {
    assert.strictEqual( instance.progressedCount, 1, 'one image reported progress' );
    done();
  } );
} );
