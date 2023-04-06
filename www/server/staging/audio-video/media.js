const PLAYER_W = '320px' ;
const PLAYER_H = '240px' ;


function MediaType(media_url)
{
  // NOTE: some items currently in media.rec (eg: *.mkv)
  //       are not well-supported by browsers.
  //       only items which map to a mime-type declared below,
  //       will present an in-line media player.
  return media_url.endsWith('ogg' ) ? 'audio/ogg'  :
         media_url.endsWith('ogv' ) ? 'video/ogg'  :
         media_url.endsWith('webm') ? 'video/webm' : '' ;
}

function LoadMedia()
{
  var player ;
  var source ;
  var play_btn ;
  var media_url ;

  if ( (player = this.querySelector('audio')) ||
       (player = this.querySelector('video'))  )
  {
    if (player.children.length == 0)
    {
      source    = document.createElement('source') ;
      play_btn  = this.querySelector('summary').querySelector('a.play') ;
      media_url = play_btn.href
      media_url = media_url.replace(/^file:\/\/\// , 'https://audio-video.gnu.org/') ; // devel

      // "initialize" media player
      source.setAttribute('type' , MediaType(media_url)) ;
      source.src = media_url ;
      player.appendChild(source) ;
    }
  }
}

function Main()
{
  var play_btns = Array.from(document.querySelectorAll('details summary .play')) ;

  for (var play_btn of play_btns)
  {
    var summary       = play_btn.parentNode ; // <summary> - the collapse widget label
    var details       = summary.parentNode ;  // <details> - the collapse widget
    var details_table = document.createElement('table') ;
    var details_tr    = document.createElement('tr'   ) ;
    var media_td      = document.createElement('td'   ) ;
    var details_td    = document.createElement('td'   ) ;
    var media_audio   = document.createElement('audio') ;
    var media_video   = document.createElement('video') ;
    var thumbnail_url = 'https://www.gnu.org/graphics/ai-gnu-news.png' // TODO: thumbnails?

    // configure media players
    media_audio.setAttribute('controls' , 'controls'   ) ;
    media_video.setAttribute('controls' , 'controls'   ) ;
    media_video.setAttribute('width'    , PLAYER_W     ) ;
    media_video.setAttribute('height'   , PLAYER_H     ) ;
    media_video.setAttribute('poster'   , thumbnail_url) ;
    media_audio.style.float = 'left' ;
    media_video.style.float = 'left' ;

    // layout
    details      .insertBefore(details_table , summary.nextSibling) ;
    details_table.appendChild(details_tr) ;
    details_tr   .appendChild(media_td  ) ;
    details_tr   .appendChild(details_td) ;

    // decide which of the <audio> and <video> elements is appropriate
    var media_url  = play_btn.href ;
    var media_type = MediaType(media_url) ;
    if (media_type && media_type.startsWith('audio/')) media_td.appendChild(media_audio) ;
    if (media_type && media_type.startsWith('video/')) media_td.appendChild(media_video) ;

    // move no-js layout into table cell of new layout
    // TODO: or template this layout?
    var elements         = Array.from(details.childNodes) ;
    var static_elements  = [summary , details_table] ;
    var dynamic_elements = elements.filter(element => !static_elements.includes(element)) ;
    for (var details_element of dynamic_elements) details_td.appendChild(details_element) ;

    // hide "play" button
    play_btn.style.display = 'none' ;

    // append <source> element to media player lazily
    details.addEventListener('toggle' , LoadMedia) ;
  }
} ; Main() ;
